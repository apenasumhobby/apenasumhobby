-- Galeria: fotos enviadas e publicadas pela equipe. Os arquivos ficam no armazenamento, fora do código.
create table public.fotos_galeria (
  id uuid primary key default gen_random_uuid(),
  caminho text not null unique,
  legenda text not null default '' check (length(legenda) <= 80),
  oficina text not null default '' check (length(oficina) <= 60),
  data date,
  publicada boolean not null default false,
  criada_em timestamptz not null default now(),
  ordem bigint generated always as identity -- define a moldura da foto; não muda depois
);
alter table public.fotos_galeria enable row level security;
revoke all on public.fotos_galeria from anon, authenticated;
grant select on public.fotos_galeria to anon, authenticated;
grant insert, update, delete on public.fotos_galeria to authenticated;
create policy ver on public.fotos_galeria for select using (publicada or public.e_admin());
create policy admin on public.fotos_galeria for all to authenticated using (public.e_admin()) with check (public.e_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('galeria', 'galeria', true, 5242880, array['image/jpeg','image/png','image/webp']) on conflict (id) do nothing;
create policy galeria_enviar on storage.objects for insert to authenticated with check (bucket_id = 'galeria' and public.e_admin());
create policy galeria_ver on storage.objects for select to authenticated using (bucket_id = 'galeria' and public.e_admin());
create policy galeria_apagar on storage.objects for delete to authenticated using (bucket_id = 'galeria' and public.e_admin());
