#!/bin/sh
# Uso: supabase/tests/rodar.sh  (precisa de um Postgres local; PGHOST/PGUSER apontam para ele)
set -e
cd "$(dirname "$0")/.."
dropdb --if-exists auh_teste; createdb auh_teste
cat tests/regras.sql tests/admin.sql > /tmp/auh_regras.sql
for f in tests/stub.sql migrations/*.sql seed.sql /tmp/auh_regras.sql; do psql -q -v ON_ERROR_STOP=1 -d auh_teste -f "$f" >/tmp/auh_teste.log 2>&1 || { cat /tmp/auh_teste.log; exit 1; }; done
tail -1 /tmp/auh_teste.log
