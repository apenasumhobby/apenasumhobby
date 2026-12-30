-- Apenas um Hobby: base do piloto. Dinheiro em centavos, horários em America/Manaus.
create table public.perfis (
  id uuid primary key references auth.users(id) on delete cascade,
  nome text not null check (length(trim(nome)) between 2 and 80),
  telefone text not null check (telefone ~ '^[0-9]{10,13}$'),
  nascimento date not null,
  criado_em timestamptz not null default now()
);
-- Admin é definida à mão (nunca pelo e-mail informado no cadastro).
create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);

create table public.oficinas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  titulo text not null,
  descricao text not null default '',
  data date not null,
  local text not null,
  inclui text[] not null default '{}',
  preco_novo int not null check (preco_novo >= 0),
  preco_volta int not null check (preco_volta >= 0),
  link_cartao_novo text,
  link_cartao_volta text,
  publicada boolean not null default false
);
create table public.turnos (
  id uuid primary key default gen_random_uuid(),
  oficina_id uuid not null references public.oficinas(id) on delete cascade,
  inicio time not null,
  fim time not null check (fim > inicio),
  vagas int not null check (vagas > 0),
  vagas_fora int not null default 0 check (vagas_fora >= 0)  -- reservas feitas antes do sistema
);
create table public.cupons (
  id uuid primary key default gen_random_uuid(),
  codigo text not null unique check (codigo = upper(codigo) and length(codigo) between 3 and 30),
  tipo text not null check (tipo in ('percentual','valor')),
  valor int not null check (valor > 0),
  limite_usos int check (limite_usos > 0),
  um_por_pessoa boolean not null default true,
  inicio date,
  fim date,
  restrito boolean not null default false,      -- só para a lista de convidadas
  reserva_previa boolean not null default false, -- quem usa já tinha vaga contada em vagas_fora
  ativo boolean not null default true,
  check (tipo <> 'percentual' or valor <= 100),
  check (not reserva_previa or (restrito and um_por_pessoa))
);
create table public.cupom_convidadas (
  cupom_id uuid not null references public.cupons(id) on delete cascade,
  contato text not null check (contato = lower(contato)), -- e-mail ou telefone só com números
  primary key (cupom_id, contato)
);
create table public.inscricoes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.perfis(id) on delete cascade,
  oficina_id uuid not null references public.oficinas(id),
  turno_id uuid not null references public.turnos(id),
  status text not null check (status in ('em_analise','aprovada','recusada','cancelada')),
  valor int not null check (valor >= 0),          -- a pagar em Pix ou cartão
  credito_usado int not null default 0 check (credito_usado >= 0),
  cupom_id uuid references public.cupons(id),
  metodo text check (metodo in ('pix','cartao')),
  comprovante text,
  presenca boolean,
  criada_em timestamptz not null default now(),
  cancelada_em timestamptz
);
create unique index inscricao_ativa on public.inscricoes (user_id, oficina_id) where status in ('em_analise','aprovada');
create index on public.inscricoes (turno_id);
create table public.creditos (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.perfis(id) on delete cascade,
  inscricao_id uuid not null references public.inscricoes(id),
  valor int not null check (valor > 0),
  saldo int not null check (saldo >= 0),
  validade date not null,
  criado_em timestamptz not null default now()
);

create function public.hoje() returns date language sql stable set search_path = ''
as $$ select (now() at time zone 'America/Manaus')::date $$;

create function public.e_admin() returns boolean language sql stable security definer set search_path = ''
as $$ select exists (select 1 from public.admins a where a.user_id = auth.uid()) $$;

-- Cadastro: cria o perfil junto com a conta e recusa menores de 18.
create function public.novo_usuario() returns trigger language plpgsql security definer set search_path = '' as $$
declare v_nasc date := (new.raw_user_meta_data->>'nascimento')::date;
begin
  if v_nasc is null or v_nasc > public.hoje() - interval '18 years' then
    raise exception 'idade_minima';
  end if;
  insert into public.perfis (id, nome, telefone, nascimento)
  values (new.id, trim(new.raw_user_meta_data->>'nome'),
          regexp_replace(coalesce(new.raw_user_meta_data->>'telefone',''), '\D', '', 'g'), v_nasc);
  return new;
end $$;
create trigger ao_criar_usuario after insert on auth.users for each row execute function public.novo_usuario();

-- Vagas por turno (público: só números).
create function public.vagas_turnos() returns table (turno_id uuid, oficina_id uuid, inicio time, fim time, vagas int, ocupadas int)
language sql stable security definer set search_path = '' as $$
  select t.id, t.oficina_id, t.inicio, t.fim, t.vagas,
         t.vagas_fora + (select count(*)::int from public.inscricoes i where i.turno_id = t.id and i.status in ('em_analise','aprovada'))
  from public.turnos t join public.oficinas o on o.id = t.oficina_id
  where o.publicada or public.e_admin()
  order by t.inicio
$$;

-- Preço para a pessoa logada: tabela, cupom e crédito. Usada na prévia e na inscrição.
create function public.orcar(p_turno uuid, p_cupom text default null, p_usar_credito boolean default false)
returns jsonb language plpgsql stable security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid(); o public.oficinas; c public.cupons;
  v_volta boolean; v_base int; v_desc int := 0; v_cred int := 0; v_email text; v_tel text;
  v_cod text := nullif(upper(trim(coalesce(p_cupom,''))), '');
begin
  if v_uid is null then raise exception 'sem_login'; end if;
  select of.* into o from public.turnos t join public.oficinas of on of.id = t.oficina_id
   where t.id = p_turno and of.publicada and of.data >= public.hoje();
  if not found then raise exception 'turno_indisponivel'; end if;
  v_volta := exists (select 1 from public.inscricoes where user_id = v_uid and status = 'aprovada' and oficina_id <> o.id);
  v_base := case when v_volta then o.preco_volta else o.preco_novo end;
  if v_cod is not null then
    select * into c from public.cupons where codigo = v_cod and ativo;
    if not found or (c.inicio is not null and public.hoje() < c.inicio) or (c.fim is not null and public.hoje() > c.fim) then
      raise exception 'cupom_invalido';
    end if;
    if c.restrito then
      select lower(u.email) into v_email from auth.users u where u.id = v_uid;
      select telefone into v_tel from public.perfis where id = v_uid;
      if not exists (select 1 from public.cupom_convidadas g where g.cupom_id = c.id and g.contato in (v_email, v_tel)) then
        raise exception 'cupom_invalido';
      end if;
    end if;
    if c.um_por_pessoa and exists (select 1 from public.inscricoes where user_id = v_uid and cupom_id = c.id and status <> 'recusada') then
      raise exception 'cupom_ja_usado';
    end if;
    if c.limite_usos is not null and (select count(*) from public.inscricoes where cupom_id = c.id and status <> 'recusada') >= c.limite_usos then
      raise exception 'cupom_esgotado';
    end if;
    v_desc := least(v_base, case c.tipo when 'percentual' then round(v_base * c.valor / 100.0)::int else c.valor end);
  end if;
  if p_usar_credito then
    select least(coalesce(sum(saldo),0)::int, v_base - v_desc) into v_cred
      from public.creditos where user_id = v_uid and validade >= public.hoje();
  end if;
  return jsonb_build_object('base', v_base, 'desconto', v_desc, 'credito', v_cred,
    'total', v_base - v_desc - v_cred, 'volta', v_volta, 'cupom_id', c.id,
    'reserva_previa', coalesce(c.reserva_previa, false),
    'link_cartao', case when v_volta then o.link_cartao_volta else o.link_cartao_novo end);
end $$;

create function public.inscrever(p_turno uuid, p_cupom text default null, p_metodo text default null,
                                 p_comprovante text default null, p_usar_credito boolean default false)
returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid(); t public.turnos; v jsonb; v_total int; v_resta int; v_usa int; v_id uuid; cr record;
  v_reserva boolean; v_fora_de uuid; v_ocup int;
begin
  if v_uid is null then raise exception 'sem_login'; end if;
  -- Uma inscrição por vez por oficina, cupom e pessoa: evita estouro em cliques simultâneos.
  select * into t from public.turnos where id = p_turno;
  if not found then raise exception 'turno_indisponivel'; end if;
  perform 1 from public.oficinas where id = t.oficina_id for update;
  perform 1 from public.cupons where codigo = upper(trim(coalesce(p_cupom,''))) for update;
  perform 1 from public.perfis where id = v_uid for update;
  select * into t from public.turnos where id = p_turno;

  if exists (select 1 from public.inscricoes where user_id = v_uid and oficina_id = t.oficina_id and status in ('em_analise','aprovada')) then
    raise exception 'ja_inscrita';
  end if;
  v := public.orcar(p_turno, p_cupom, p_usar_credito);
  v_total := (v->>'total')::int;
  v_reserva := (v->>'reserva_previa')::boolean;
  if v_reserva then
    -- A vaga dela já estava contada: sai de vagas_fora (deste turno ou, se trocou de turno, do outro).
    select id into v_fora_de from public.turnos where oficina_id = t.oficina_id and vagas_fora > 0
     order by (id = p_turno) desc limit 1;
  end if;
  select t.vagas_fora + count(*) - (case when v_fora_de = p_turno then 1 else 0 end) into v_ocup
    from public.inscricoes where turno_id = p_turno and status in ('em_analise','aprovada');
  if v_ocup >= t.vagas then raise exception 'turno_lotado'; end if;

  if v_total > 0 then
    if p_metodo is null or p_metodo not in ('pix','cartao') then raise exception 'metodo_invalido'; end if;
    if p_comprovante is null or split_part(p_comprovante,'/',1) <> v_uid::text
       or not exists (select 1 from storage.objects where bucket_id = 'comprovantes' and name = p_comprovante) then
      raise exception 'sem_comprovante';
    end if;
  end if;

  insert into public.inscricoes (user_id, oficina_id, turno_id, status, valor, credito_usado, cupom_id, metodo, comprovante)
  values (v_uid, t.oficina_id, p_turno, case when v_total = 0 then 'aprovada' else 'em_analise' end, v_total,
          (v->>'credito')::int, (v->>'cupom_id')::uuid,
          case when v_total > 0 then p_metodo end, case when v_total > 0 then p_comprovante end)
  returning id into v_id;

  if v_fora_de is not null then update public.turnos set vagas_fora = vagas_fora - 1 where id = v_fora_de; end if;

  v_resta := (v->>'credito')::int;
  for cr in select id, saldo from public.creditos where user_id = v_uid and saldo > 0 and validade >= public.hoje() order by validade, criado_em loop
    exit when v_resta <= 0;
    v_usa := least(cr.saldo, v_resta);
    update public.creditos set saldo = saldo - v_usa where id = cr.id;
    v_resta := v_resta - v_usa;
  end loop;
  return v_id;
end $$;

-- Cancelamento pela participante: 7 dias ou mais = 100% em crédito; de 72h a 7 dias = 50%; depois, nada.
create function public.cancelar(p_inscricao uuid) returns int
language plpgsql security definer set search_path = '' as $$
declare i public.inscricoes; v_comeca timestamptz; v_falta interval; v_pago int; v_credito int;
begin
  select * into i from public.inscricoes where id = p_inscricao and user_id = auth.uid() for update;
  if not found then raise exception 'nao_encontrada'; end if;
  if i.status = 'em_analise' then raise exception 'em_analise'; end if;
  if i.status <> 'aprovada' then raise exception 'nao_encontrada'; end if;
  select ((o.data + t.inicio) at time zone 'America/Manaus') into v_comeca
    from public.turnos t join public.oficinas o on o.id = t.oficina_id where t.id = i.turno_id;
  v_falta := v_comeca - now();
  if v_falta <= interval '0' then raise exception 'ja_aconteceu'; end if;
  v_pago := i.valor + i.credito_usado;
  v_credito := case when v_falta >= interval '168 hours' then v_pago
                    when v_falta >= interval '72 hours' then v_pago / 2 else 0 end;
  update public.inscricoes set status = 'cancelada', cancelada_em = now() where id = i.id;
  if v_credito > 0 then
    insert into public.creditos (user_id, inscricao_id, valor, saldo, validade)
    values (i.user_id, i.id, v_credito, v_credito, (public.hoje() + interval '3 months')::date);
  end if;
  return v_credito;
end $$;

create function public.analisar(p_inscricao uuid, p_aprovar boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare i public.inscricoes;
begin
  if not public.e_admin() then raise exception 'sem_permissao'; end if;
  select * into i from public.inscricoes where id = p_inscricao and status = 'em_analise' for update;
  if not found then raise exception 'nao_encontrada'; end if;
  update public.inscricoes set status = case when p_aprovar then 'aprovada' else 'recusada' end where id = i.id;
  if not p_aprovar then
    if i.credito_usado > 0 then -- devolve o crédito
      insert into public.creditos (user_id, inscricao_id, valor, saldo, validade)
      values (i.user_id, i.id, i.credito_usado, i.credito_usado, (public.hoje() + interval '3 months')::date);
    end if;
    if exists (select 1 from public.cupons where id = i.cupom_id and reserva_previa) then
      update public.turnos set vagas_fora = vagas_fora + 1 where id = i.turno_id;
    end if;
  end if;
end $$;

create function public.marcar_presenca(p_inscricao uuid, p_presente boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.e_admin() then raise exception 'sem_permissao'; end if;
  update public.inscricoes set presenca = p_presente where id = p_inscricao and status = 'aprovada';
  if not found then raise exception 'nao_encontrada'; end if;
end $$;

-- Permissões: tudo fechado, depois libera só o necessário. Inscrições e créditos só mudam pelas funções.
alter table public.perfis enable row level security;
alter table public.admins enable row level security;
alter table public.oficinas enable row level security;
alter table public.turnos enable row level security;
alter table public.cupons enable row level security;
alter table public.cupom_convidadas enable row level security;
alter table public.inscricoes enable row level security;
alter table public.creditos enable row level security;
revoke all on all tables in schema public from anon, authenticated;
revoke execute on all functions in schema public from public, anon, authenticated;

grant select on public.oficinas, public.turnos to anon, authenticated;
grant select on public.perfis, public.inscricoes, public.creditos, public.cupons, public.cupom_convidadas to authenticated;
grant update (nome, telefone) on public.perfis to authenticated;
grant insert, update, delete on public.oficinas, public.turnos, public.cupons, public.cupom_convidadas to authenticated;
grant execute on function public.vagas_turnos(), public.hoje(), public.e_admin() to anon, authenticated;
grant execute on function public.orcar(uuid,text,boolean), public.inscrever(uuid,text,text,text,boolean),
  public.cancelar(uuid), public.analisar(uuid,boolean), public.marcar_presenca(uuid,boolean) to authenticated;

create policy ver on public.perfis for select to authenticated using (id = auth.uid() or public.e_admin());
create policy editar on public.perfis for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy ver on public.oficinas for select using (publicada or public.e_admin());
create policy admin on public.oficinas for all to authenticated using (public.e_admin()) with check (public.e_admin());
create policy ver on public.turnos for select using (exists (select 1 from public.oficinas o where o.id = oficina_id and (o.publicada or public.e_admin())));
create policy admin on public.turnos for all to authenticated using (public.e_admin()) with check (public.e_admin());
create policy admin on public.cupons for all to authenticated using (public.e_admin()) with check (public.e_admin());
create policy admin on public.cupom_convidadas for all to authenticated using (public.e_admin()) with check (public.e_admin());
create policy ver on public.inscricoes for select to authenticated using (user_id = auth.uid() or public.e_admin());
create policy ver on public.creditos for select to authenticated using (user_id = auth.uid() or public.e_admin());

-- Comprovantes: arquivo privado, cada uma envia na própria pasta.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('comprovantes','comprovantes', false, 5242880, array['image/jpeg','image/png','image/webp','application/pdf']);
create policy comprovante_enviar on storage.objects for insert to authenticated
  with check (bucket_id = 'comprovantes' and (storage.foldername(name))[1] = auth.uid()::text);
create policy comprovante_ver on storage.objects for select to authenticated
  using (bucket_id = 'comprovantes' and ((storage.foldername(name))[1] = auth.uid()::text or public.e_admin()));
