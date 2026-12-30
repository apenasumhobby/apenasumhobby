-- Campos do perfil, depoimentos, "Quem já vai" e propostas de parceria, como no protótipo.
alter table public.perfis
  add column autoriza_imagem boolean not null default false,
  add column avisar boolean not null default false,
  add column aparecer boolean not null default false,
  add column foto text;
grant update (autoriza_imagem, avisar, aparecer, foto) on public.perfis to authenticated;

-- Foto de perfil: pública para leitura, cada uma escreve na própria pasta.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('fotos','fotos', true, 3145728, array['image/jpeg','image/png','image/webp']);
create policy foto_enviar on storage.objects for insert to authenticated
  with check (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
create policy foto_apagar on storage.objects for delete to authenticated
  using (bucket_id = 'fotos' and (storage.foldername(name))[1] = auth.uid()::text);
alter table public.perfis add constraint foto_propria check (foto is null or split_part(foto,'/',1) = id::text);

create table public.depoimentos (
  user_id uuid primary key references public.perfis(id) on delete cascade, -- um por pessoa
  inscricao_id uuid not null references public.inscricoes(id),
  texto text not null check (length(trim(texto)) between 10 and 280),
  com_foto boolean not null default false,
  status text not null default 'analise' check (status in ('analise','publicado','recusado')),
  criado_em timestamptz not null default now()
);
alter table public.depoimentos enable row level security;
revoke all on public.depoimentos from anon, authenticated;
grant select, delete on public.depoimentos to authenticated;
grant update (status) on public.depoimentos to authenticated;
create policy ver on public.depoimentos for select to authenticated using (user_id = auth.uid() or public.e_admin());
create policy apagar on public.depoimentos for delete to authenticated using (user_id = auth.uid() or public.e_admin());
create policy moderar on public.depoimentos for update to authenticated using (public.e_admin()) with check (public.e_admin());

-- Só quem se inscreveu, não desmarcou e teve presença na chamada. Editar volta para análise.
create function public.enviar_depoimento(p_inscricao uuid, p_texto text, p_com_foto boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not exists (select 1 from public.inscricoes where id = p_inscricao and user_id = auth.uid() and status = 'aprovada' and presenca) then
    raise exception 'sem_presenca';
  end if;
  insert into public.depoimentos (user_id, inscricao_id, texto, com_foto)
  values (auth.uid(), p_inscricao, trim(p_texto), p_com_foto)
  on conflict (user_id) do update set inscricao_id = excluded.inscricao_id, texto = excluded.texto,
    com_foto = excluded.com_foto, status = 'analise', criado_em = now();
end $$;

create function public.depoimentos_publicos() returns table (texto text, nome text, oficina text, data date, foto text)
language sql stable security definer set search_path = '' as $$
  select d.texto, split_part(p.nome,' ',1), o.titulo, o.data, case when d.com_foto then p.foto end
  from public.depoimentos d
  join public.perfis p on p.id = d.user_id
  join public.inscricoes i on i.id = d.inscricao_id
  join public.oficinas o on o.id = i.oficina_id
  where d.status = 'publicado'
  order by d.criado_em desc limit 30
$$;

-- "Quem já vai": só quem marcou que quer aparecer, só primeiro nome e foto, e só para quem está logada.
create function public.quem_vai(p_oficina uuid) returns table (nome text, foto text)
language sql stable security definer set search_path = '' as $$
  select split_part(p.nome,' ',1), p.foto
  from public.inscricoes i join public.perfis p on p.id = i.user_id
  where i.oficina_id = p_oficina and i.status = 'aprovada' and p.aparecer and auth.uid() is not null
  order by i.criada_em limit 8
$$;

create table public.propostas (
  id uuid primary key default gen_random_uuid(),
  empresa text not null check (length(trim(empresa)) between 2 and 120),
  contato text not null check (length(trim(contato)) between 5 and 160),
  criado_em timestamptz not null default now()
);
alter table public.propostas enable row level security;
revoke all on public.propostas from anon, authenticated;
grant insert (empresa, contato) on public.propostas to anon, authenticated;
grant select, delete on public.propostas to authenticated;
create policy enviar on public.propostas for insert to anon, authenticated with check (true);
create policy admin on public.propostas for select to authenticated using (public.e_admin());
create policy apagar on public.propostas for delete to authenticated using (public.e_admin());

revoke execute on function public.enviar_depoimento(uuid,text,boolean), public.depoimentos_publicos(), public.quem_vai(uuid) from public, anon, authenticated;
grant execute on function public.depoimentos_publicos() to anon, authenticated;
grant execute on function public.enviar_depoimento(uuid,text,boolean), public.quem_vai(uuid) to authenticated;

-- O cadastro já pergunta sobre o uso de imagem.
create or replace function public.novo_usuario() returns trigger language plpgsql security definer set search_path = '' as $$
declare v_nasc date := (new.raw_user_meta_data->>'nascimento')::date;
begin
  if v_nasc is null or v_nasc > public.hoje() - interval '18 years' then
    raise exception 'idade_minima';
  end if;
  insert into public.perfis (id, nome, telefone, nascimento, autoriza_imagem)
  values (new.id, trim(new.raw_user_meta_data->>'nome'),
          regexp_replace(coalesce(new.raw_user_meta_data->>'telefone',''), '\D', '', 'g'), v_nasc,
          coalesce((new.raw_user_meta_data->>'autoriza_imagem')::boolean, false));
  return new;
end $$;
