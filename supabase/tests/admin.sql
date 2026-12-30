-- Roda depois de regras.sql (usa as funções e contas de lá).
select pg_temp.como(:'u1');
select pg_temp.erro($$select salvar_oficina('{}')$$, 'sem_permissao');
select pg_temp.como(:'adm');
create function pg_temp.ofi(id uuid, extra jsonb default '{}') returns jsonb language sql as $$
  select jsonb_build_object('id', o.id, 'titulo', o.titulo, 'descricao', o.descricao, 'data', o.data, 'local', o.local, 'inclui', o.inclui,
    'preco_novo', o.preco_novo, 'preco_volta', o.preco_volta, 'publicada', o.publicada,
    'turnos', (select jsonb_agg(jsonb_build_object('id', t.id, 'inicio', t.inicio, 'fim', t.fim, 'vagas', t.vagas, 'vagas_fora', t.vagas_fora) order by t.inicio) from public.turnos t where t.oficina_id = o.id)) || extra
  from public.oficinas o where o.id = $1 $$;
select id as vb from oficinas where slug = 'vision-board' \gset
select pg_temp.ok(salvar_oficina(pg_temp.ofi(:'vb', '{"titulo":"Vision Board 2027 (novo)"}')) = :'vb', 'edita título');
select pg_temp.erro(format('select salvar_oficina(pg_temp.ofi(%L, %L))', :'vb', '{"publicada":false}'), 'tem_inscritas');
select pg_temp.erro(format('select salvar_oficina(jsonb_set(pg_temp.ofi(%L), %L, %L))', :'vb', '{turnos,0,vagas}', '1'), 'vagas_menor');
select pg_temp.erro(format('select salvar_oficina(pg_temp.ofi(%L, jsonb_build_object(%L, jsonb_build_array(pg_temp.ofi(%L)->%L->0))))', :'vb', 'turnos', :'vb', 'turnos'), 'turno_com_inscricao');
select pg_temp.erro(format('select salvar_oficina(pg_temp.ofi(%L, %L))', :'vb', '{"data":"2001-01-01"}'), 'data_passada');
select pg_temp.erro(format('select salvar_oficina(pg_temp.ofi(%L, %L))', :'vb', '{"link_novo":"javascript:alert(1)"}'), 'link_invalido');
select salvar_oficina('{"titulo":"Bordado Livre","data":"2030-03-02","local":"Sala","preco_novo":100,"preco_volta":90,"publicada":true,"turnos":[{"inicio":"09:00","fim":"12:00","vagas":10}]}') as nova \gset
select pg_temp.ok((select slug from oficinas where id = :'nova') = 'bordado-livre', 'endereço gerado');
select pg_temp.ok(salvar_oficina(pg_temp.ofi(:'nova', '{"publicada":false}')) = :'nova', 'despublica sem inscritas');

insert into cupons (codigo, tipo, valor) values ('LISTA', 'percentual', 10);
select id as cup from cupons where codigo = 'LISTA' \gset
select salvar_convidadas(:'cup', array['A@ex.com','a@ex.com'], false);
select pg_temp.ok((select restrito from cupons where id = :'cup') and (select count(*) from cupom_convidadas where cupom_id = :'cup') = 1, 'lista salva');
select pg_temp.erro(format('select salvar_convidadas(%L, %L, false)', :'cup', '{}'), 'lista_vazia');
select 'PAINEL OK';

-- Galeria: só a equipe publica; o público vê só o publicado.
insert into fotos_galeria (caminho, publicada) values ('a.jpg', true), ('b.jpg', false);
set role anon;
select pg_temp.como(null);
select pg_temp.ok((select count(*) from fotos_galeria) = 1, 'público vê só publicada');
select pg_temp.erro($$insert into fotos_galeria (caminho) values ('x.jpg')$$, 'permission denied');
reset role;
set role authenticated;
select pg_temp.como(:'u1');
select pg_temp.erro($$insert into fotos_galeria (caminho) values ('x.jpg')$$, 'row-level security');
reset role;
select 'GALERIA OK';

-- Banner: só a equipe troca.
set role authenticated;
select pg_temp.como(:'u1');
update oficinas set banner = 'x.jpg';
reset role;
select pg_temp.ok((select count(*) from oficinas where banner is not null) = 0, 'participante não troca banner');
select 'BANNER OK';
