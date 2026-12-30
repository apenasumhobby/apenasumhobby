\set ON_ERROR_STOP on
create function pg_temp.cria(n int, nasc text default '1998-05-05') returns uuid language plpgsql as $$
declare v uuid := ('00000000-0000-0000-0000-'||lpad(n::text,12,'0'))::uuid;
begin insert into auth.users values (v, 'p'||n||'@ex.com', jsonb_build_object('nome','Pessoa '||n,'telefone','9299999'||lpad(n::text,4,'0'),'nascimento',nasc));
  insert into storage.objects values ('comprovantes', v||'/c.png'); return v; end $$;
create function pg_temp.como(v uuid) returns void language sql as $$ select set_config('teste.uid', coalesce(v::text,''), false) $$;
create function pg_temp.erro(q text, esperado text) returns void language plpgsql as $$
begin execute q; raise exception 'deveria falhar: %', esperado;
exception when others then if position(esperado in sqlerrm) = 0 then raise; end if; end $$;
create function pg_temp.ok(c boolean, m text) returns void language plpgsql as $$ begin if c is not true then raise exception 'FALHOU: %', m; end if; end $$;
create function pg_temp.ins(u uuid, turno uuid, cupom text default null) returns uuid language plpgsql as $$
begin perform pg_temp.como(u); return public.inscrever(turno, cupom, 'pix', u||'/c.png'); end $$;

select pg_temp.erro($$select pg_temp.cria(999, '2015-01-01')$$, 'idade_minima');
select id as manha from turnos where inicio='09:00' \gset
select id as tarde from turnos where inicio='14:00' \gset
select pg_temp.cria(n) from generate_series(1,20) n;
insert into admins select id from auth.users where email='p20@ex.com';
\set u1 '00000000-0000-0000-0000-000000000001'
\set u2 '00000000-0000-0000-0000-000000000002'
\set u3 '00000000-0000-0000-0000-000000000003'
\set u4 '00000000-0000-0000-0000-000000000004'
\set u5 '00000000-0000-0000-0000-000000000005'
\set adm '00000000-0000-0000-0000-000000000020'

-- preço, comprovante e duplicidade
select pg_temp.como(:'u1');
select pg_temp.ok((orcar(:'manha')->>'total')::int = 13000, 'preço novo');
select pg_temp.erro(format('select inscrever(%L, null, %L, %L)', :'manha', 'pix', :'u2'||'/c.png'), 'sem_comprovante');
select pg_temp.ins(:'u1', :'manha') as i1 \gset
select pg_temp.erro(format('select pg_temp.ins(%L,%L)', :'u1', :'tarde'), 'ja_inscrita');
-- turno da tarde: 12 fora + 3 = 15
select pg_temp.ins(('00000000-0000-0000-0000-'||lpad(n::text,12,'0'))::uuid, :'tarde') from generate_series(10,12) n;
select pg_temp.erro(format('select pg_temp.ins(%L,%L)', :'u2', :'tarde'), 'turno_lotado');
-- cupom de reserva prévia: entra mesmo com o turno cheio, sem contar duas vezes
insert into cupons (codigo,tipo,valor,restrito,reserva_previa) values ('JARESERVEI','percentual',100,true,true);
insert into cupom_convidadas select id, 'p2@ex.com' from cupons;
insert into cupom_convidadas select id, '92999990003' from cupons;
select pg_temp.erro(format('select pg_temp.ins(%L,%L,%L)', :'u4', :'manha', 'jareservei'), 'cupom_invalido');
select pg_temp.como(:'u2');
select inscrever(:'tarde', 'jareservei') as i2 \gset
select pg_temp.ok((select status='aprovada' and valor=0 from inscricoes where id=:'i2'), '100% confirma na hora');
select pg_temp.ok((select ocupadas=15 from vagas_turnos() where turno_id=:'tarde'), 'não conta duas vezes');
-- convidada da manhã que troca para a tarde cheia não passa
select pg_temp.erro(format('select pg_temp.ins(%L,%L,%L)', :'u3', :'tarde', 'jareservei'), 'turno_lotado');
select pg_temp.como(:'u3'); select inscrever(:'manha', 'jareservei');
select pg_temp.ok((select ocupadas=8 from vagas_turnos() where turno_id=:'manha'), 'manhã 6 fora + 2');
-- cupom parcial com limite
insert into cupons (codigo,tipo,valor,limite_usos) values ('DEZ','valor',1000,1);
select pg_temp.como(:'u4'); select inscrever(:'manha','dez','pix',:'u4'||'/c.png') as i4 \gset
select pg_temp.ok((select valor=12000 from inscricoes where id=:'i4'), 'desconto parcial');
select pg_temp.erro(format('select pg_temp.ins(%L,%L,%L)', :'u5', :'manha', 'DEZ'), 'cupom_esgotado');

-- admin aprova; participante não
select pg_temp.como(:'u1');
select pg_temp.erro(format('select analisar(%L,true)', :'i1'), 'sem_permissao');
select pg_temp.erro(format('select cancelar(%L)', :'i1'), 'em_analise');
select pg_temp.como(:'adm'); select analisar(:'i1', true); select analisar(:'i4', false);
select pg_temp.ok((select status='recusada' from inscricoes where id=:'i4'), 'recusa');

-- cancelamento: 100%, 50% e nada
update oficinas set data = hoje() + 10;
select pg_temp.como(:'u1'); select pg_temp.ok(cancelar(:'i1') = 13000, 'crédito 100%');
select pg_temp.ok((orcar(:'manha',null,true)->>'total')::int = 0, 'crédito abate');
select inscrever(:'manha', null, null, null, true) as i6 \gset
select pg_temp.ok((select sum(saldo)=0 from creditos where user_id=:'u1'), 'crédito consumido');
update oficinas set data = hoje() + 5;
select pg_temp.ok(cancelar(:'i6') = 6500, 'crédito 50%');
select pg_temp.como(:'u5'); select pg_temp.ins(:'u5', :'manha') as i7 \gset
select pg_temp.como(:'adm'); select analisar(:'i7', true);
update oficinas set data = hoje() + 1;
select pg_temp.como(:'u5'); select pg_temp.ok(cancelar(:'i7') = 0, 'sem crédito');

-- permissões de verdade, como visitante e como participante
set role anon; select pg_temp.como(null);
select pg_temp.ok((select count(*)=1 from oficinas), 'visitante vê oficina');
select pg_temp.erro('select * from perfis', 'permission denied');
select pg_temp.erro('select * from cupons', 'permission denied');
select pg_temp.erro(format('select inscrever(%L)', :'manha'), 'permission denied');
reset role; set role authenticated; select pg_temp.como(:'u5');
select pg_temp.ok((select count(*)=1 from perfis), 'só o próprio perfil');
select pg_temp.ok((select count(*)=0 from cupons), 'cupons só admin');
select pg_temp.erro('update inscricoes set status=''aprovada''', 'permission denied');
select pg_temp.erro('insert into admins values (auth.uid())', 'permission denied');
select pg_temp.erro('update perfis set nascimento=''2015-01-01''', 'permission denied');
reset role;
-- depoimento: só com presença confirmada na chamada
set role authenticated; select pg_temp.como(:'u5');
select pg_temp.erro(format('select enviar_depoimento(%L, ''Foi muito bom mesmo'', false)', gen_random_uuid()), 'sem_presenca');
reset role;
update inscricoes set presenca = true where id = (select id from inscricoes where status='aprovada' limit 1);
select id as insc, user_id as dona from inscricoes where presenca limit 1 \gset
set role authenticated; select pg_temp.como(:'dona');
select enviar_depoimento(:'insc', 'Foi muito bom mesmo', false);
select pg_temp.ok((select status='analise' from depoimentos), 'entra em análise');
select pg_temp.erro('update depoimentos set texto=''x''', 'permission denied');
update depoimentos set status='publicado';
select pg_temp.ok((select status='analise' from depoimentos), 'não publica o próprio');
reset role; set role anon; select pg_temp.como(null);
select pg_temp.ok((select count(*)=0 from depoimentos_publicos()), 'só publicados aparecem');
insert into propostas (empresa, contato) values ('Loja X', '92900000000');
select pg_temp.erro('select * from propostas', 'permission denied');
reset role;
\echo TODOS OS TESTES PASSARAM
