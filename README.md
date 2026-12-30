# Apenas um Hobby

Site e gestão de oficinas. Next.js (React + TypeScript) e Supabase (São Paulo).

## Rodar

    npm install
    npm run dev

`.env` tem só valores públicos. Nunca coloque a chave `service_role` no repositório.

## Banco

- Regras (vagas, preços, cupons, cancelamento, permissões) ficam em `supabase/migrations`.
- `npm run test:db` testa as regras em um Postgres local.
- `supabase/seed.sql` cria o piloto (já aplicado no projeto).

## Tornar alguém admin

Crie a conta pelo site e rode no SQL Editor do Supabase:

    insert into public.admins select id from auth.users where email = 'EMAIL_DA_ADMIN';

## Antes de abrir para o público

- Configurar e-mail próprio (SMTP) no Supabase e o endereço do site em Authentication > URL Configuration.
- Publicar política de privacidade e de cancelamento.
- Vercel no plano Pro (o Hobby não permite uso comercial).
