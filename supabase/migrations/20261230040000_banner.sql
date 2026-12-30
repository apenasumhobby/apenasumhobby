-- Banner da oficina: a equipe anexa no cadastro; o arquivo fica no armazenamento, fora do código.
alter table public.oficinas add column banner text;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('banners', 'banners', true, 5242880, array['image/jpeg','image/png','image/webp']) on conflict (id) do nothing;
create policy banners_enviar on storage.objects for insert to authenticated with check (bucket_id = 'banners' and public.e_admin());
create policy banners_ver on storage.objects for select to authenticated using (bucket_id = 'banners' and public.e_admin());
create policy banners_apagar on storage.objects for delete to authenticated using (bucket_id = 'banners' and public.e_admin());
