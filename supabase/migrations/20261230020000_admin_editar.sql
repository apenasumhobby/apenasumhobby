-- Painel: criar e editar oficinas e a lista dos cupons, sem estragar o que já foi registrado.
create function public.salvar_oficina(p jsonb) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid := nullif(p->>'id','')::uuid; o public.oficinas; t jsonb; v_turno public.turnos; v_tid uuid; v_ficam uuid[] := '{}';
  v_data date := (p->>'data')::date; v_titulo text := trim(p->>'titulo'); v_local text := trim(p->>'local');
  v_pub boolean := coalesce((p->>'publicada')::boolean, false); v_inclui text[]; v_slug text; v_base text; n int := 1;
  v_passou boolean := false; v_ocup int;
  v_novo text := nullif(trim(coalesce(p->>'link_novo','')),''); v_volta text := nullif(trim(coalesce(p->>'link_volta','')),'');
begin
  if not public.e_admin() then raise exception 'sem_permissao'; end if;
  if coalesce(length(v_titulo),0) < 3 or coalesce(length(v_local),0) < 3 or v_data is null
     or jsonb_array_length(coalesce(p->'turnos','[]')) = 0 then raise exception 'dados_invalidos'; end if;
  if (v_novo is not null and v_novo !~ '^https://') or (v_volta is not null and v_volta !~ '^https://') then raise exception 'link_invalido'; end if;
  select coalesce(array_agg(trim(x)), '{}') into v_inclui from jsonb_array_elements_text(coalesce(p->'inclui','[]')) x where trim(x) <> '';

  if v_id is null then
    if v_data < public.hoje() then raise exception 'data_passada'; end if;
    v_base := trim(both '-' from regexp_replace(translate(lower(v_titulo), 'áàâãäéèêëíìîïóòôõöúùûüç', 'aaaaaeeeeiiiiooooouuuuc'), '[^a-z0-9]+', '-', 'g'));
    v_slug := v_base;
    while exists (select 1 from public.oficinas where slug = v_slug) loop n := n + 1; v_slug := v_base || '-' || n; end loop;
    insert into public.oficinas (slug, titulo, descricao, data, local, inclui, preco_novo, preco_volta, link_cartao_novo, link_cartao_volta, publicada)
    values (v_slug, v_titulo, coalesce(trim(p->>'descricao'),''), v_data, v_local, v_inclui, (p->>'preco_novo')::int, (p->>'preco_volta')::int, v_novo, v_volta, v_pub)
    returning id into v_id;
  else
    select * into o from public.oficinas where id = v_id for update;
    if not found then raise exception 'nao_encontrada'; end if;
    v_passou := o.data < public.hoje();
    if v_data <> o.data then
      if v_passou then raise exception 'encerrada_travada'; end if;
      if v_data < public.hoje() then raise exception 'data_passada'; end if;
    end if;
    if o.publicada and not v_pub and exists (select 1 from public.inscricoes where oficina_id = v_id) then
      raise exception 'tem_inscritas';
    end if;
    update public.oficinas set titulo = v_titulo, descricao = coalesce(trim(p->>'descricao'),''), data = v_data, local = v_local,
      inclui = v_inclui, preco_novo = (p->>'preco_novo')::int, preco_volta = (p->>'preco_volta')::int,
      link_cartao_novo = v_novo, link_cartao_volta = v_volta, publicada = v_pub where id = v_id;
  end if;

  for t in select * from jsonb_array_elements(p->'turnos') loop
    v_tid := nullif(t->>'id','')::uuid;
    if v_tid is null then
      if v_passou then raise exception 'encerrada_travada'; end if;
      insert into public.turnos (oficina_id, inicio, fim, vagas, vagas_fora)
      values (v_id, (t->>'inicio')::time, (t->>'fim')::time, (t->>'vagas')::int, coalesce((t->>'vagas_fora')::int,0))
      returning id into v_tid;
    else
      select * into v_turno from public.turnos where id = v_tid and oficina_id = v_id for update;
      if not found then raise exception 'nao_encontrada'; end if;
      if v_passou and (v_turno.inicio <> (t->>'inicio')::time or v_turno.fim <> (t->>'fim')::time) then raise exception 'encerrada_travada'; end if;
      select count(*) into v_ocup from public.inscricoes where turno_id = v_tid and status in ('em_analise','aprovada');
      if (t->>'vagas')::int < v_ocup + coalesce((t->>'vagas_fora')::int,0) then raise exception 'vagas_menor'; end if;
      update public.turnos set inicio = (t->>'inicio')::time, fim = (t->>'fim')::time, vagas = (t->>'vagas')::int,
        vagas_fora = coalesce((t->>'vagas_fora')::int,0) where id = v_tid;
    end if;
    if (select t2.vagas < t2.vagas_fora from public.turnos t2 where t2.id = v_tid) then raise exception 'vagas_menor'; end if;
    v_ficam := v_ficam || v_tid;
  end loop;
  if exists (select 1 from public.turnos x where x.oficina_id = v_id and x.id <> all(v_ficam)
             and (v_passou or x.vagas_fora > 0 or exists (select 1 from public.inscricoes i where i.turno_id = x.id))) then
    raise exception 'turno_com_inscricao';
  end if;
  delete from public.turnos where oficina_id = v_id and id <> all(v_ficam);
  return v_id;
end $$;

create function public.salvar_convidadas(p_cupom uuid, p_contatos text[], p_reserva boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare c public.cupons; v_lista text[];
begin
  if not public.e_admin() then raise exception 'sem_permissao'; end if;
  select * into c from public.cupons where id = p_cupom for update;
  if not found then raise exception 'nao_encontrada'; end if;
  select coalesce(array_agg(distinct lower(trim(x))), '{}') into v_lista from unnest(coalesce(p_contatos,'{}')) x where trim(x) <> '';
  -- Um cupom de lista nunca vira aberto a todo mundo por esvaziar a lista.
  if cardinality(v_lista) = 0 and (c.restrito or p_reserva) then raise exception 'lista_vazia'; end if;
  if p_reserva <> c.reserva_previa and exists (select 1 from public.inscricoes where cupom_id = c.id) then raise exception 'reserva_travada'; end if;
  delete from public.cupom_convidadas where cupom_id = c.id;
  insert into public.cupom_convidadas (cupom_id, contato) select c.id, unnest(v_lista);
  update public.cupons set restrito = cardinality(v_lista) > 0, reserva_previa = p_reserva,
    um_por_pessoa = um_por_pessoa or p_reserva where id = c.id;
end $$;

revoke execute on function public.salvar_oficina(jsonb), public.salvar_convidadas(uuid,text[],boolean) from public, anon;
grant execute on function public.salvar_oficina(jsonb), public.salvar_convidadas(uuid,text[],boolean) to authenticated;
