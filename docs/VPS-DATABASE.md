# PostgreSQL na VPS com PixiJS

Execute os comandos em Bash na raiz do projeto com o Compose já configurado. O cliente e o game usam a API e o banco TypeScript/Postgres sem precisar restaurar arquivos do SQL Server. Levar contas e progresso de outro servidor exige migração separada.

## Primeira instalação

1. O Compose já fornece a mesma `DATABASE_URL` à API e ao game com o host interno `postgres:5432`. Sem URL, [o driver](../packages/db/src/client.ts) pode escolher PGlite e cada contêiner ter dados isolados. Preserve o volume `pg_data` e mantenha o banco fora das portas públicas. Evite `docker compose --env-file .env.pixi -f compose.pixi.yml down -v`, que remove volumes.
2. Inicie uma única API. [O bootstrap](../apps/api/src/app.ts) aplica as migrações com `DB_MIGRATE=true` e importa os dados com `DB_SEED_IF_EMPTY=true` se `game."Shop_Goods"` estiver vazia. Os dois parâmetros são verdadeiros por padrão. Os insumos são `packages/db/drizzle` e `packages/db/seed`. O diretório `vendor/_dbexport` só atende à importação alternativa.
3. Verifique o resultado antes de abrir o jogo.

```bash
docker compose --env-file .env.pixi -f compose.pixi.yml up -d --build --wait postgres api
docker compose --env-file .env.pixi -f compose.pixi.yml exec -T api node -e 'fetch("http://127.0.0.1:8080/healthz").then(r=>{if(!r.ok)process.exit(1)})'
docker compose --env-file .env.pixi -f compose.pixi.yml exec -T postgres sh -c 'psql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"' <<'SQL'
SELECT current_database(), current_setting('TimeZone');
SELECT count(*) AS itens FROM game."Shop_Goods";
SELECT count(*) AS missoes FROM game."Mission_Info";
SELECT count(*) AS canais FROM player."Server_List";
SQL
```

Aguarde a API terminar a carga antes de testar o HTTP. Se falhar, confira `docker compose --env-file .env.pixi -f compose.pixi.yml logs --tail=80 api` localmente. A revisão auditada contém 130 arquivos gzip legíveis, com 7.657 itens, 177 missões e 1 canal. O [manifesto](../packages/db/seed/manifest.json) registra as contagens. [O importador](../packages/db/src/seed.ts) usa as linhas reais do gzip.

**Um seed interrompido pode ficar parcial.** Cada tabela tem sua própria transação com `TRUNCATE ... RESTART IDENTITY`. Se a carga parar depois de preencher a loja, o próximo boot pode pular as tabelas restantes. Em instalação nova, refaça o teste em outro volume vazio. Em banco com jogadores, faça backup e diagnostique as tabelas afetadas antes de alterar dados. Evite `db:seed` em atualizações. Depois de confirmar a primeira carga, configure `DB_SEED_IF_EMPTY=false` na API e recrie o serviço.

## Primeiro administrador

Cadastre uma conta sua pelo site antes da abertura pública. Não execute `db:dev-account` na VPS. O script cria credenciais conhecidas. Abra o console privado do banco.

```bash
docker compose --env-file .env.pixi -f compose.pixi.yml exec postgres sh -c 'psql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$POSTGRES_DB"'
```

No psql, confira a identidade da conta recém-criada antes de informar o ID. O exemplo evita sobrescrever permissões existentes.

```sql
\prompt 'Login exato: ' login
SELECT "ID", "UserName", "CreatedAt" FROM member."Accounts" WHERE "UserName" = :'login';
\prompt 'ID confirmado: ' id
UPDATE member."Accounts" AS a SET "IsAdmin" = true
WHERE a."ID" = :'id'::integer AND a."UserName" = :'login' AND NOT a."IsBanned"
  AND NOT EXISTS (SELECT 1 FROM app."AccountRoles" r WHERE r."AccountID" = a."ID")
RETURNING "ID", "UserName", "IsAdmin";
\q
```

Confirme uma linha atualizada, entre novamente e teste o painel. [A API](../apps/api/src/routes/auth.ts) dá precedência a um papel ativo em `app."AccountRoles"`. Teste também que uma conta comum não acessa a área administrativa.

## Backup e ensaio de restauração

Faça backup antes de cada atualização e periodicamente. O exemplo cria um dump privado fora do projeto e verifica se o catálogo abre. Execute o bloco inteiro na mesma sessão.

```bash
set -eu
umask 077
mkdir -p "$HOME/ddtank-backups"
dump="$HOME/ddtank-backups/$(date -u +%Y%m%dT%H%M%SZ).dump"
docker compose --env-file .env.pixi -f compose.pixi.yml exec -T postgres sh -c 'pg_dump -Fc -U "$POSTGRES_USER" -d "$POSTGRES_DB"' > "$dump"
docker compose --env-file .env.pixi -f compose.pixi.yml exec -T postgres pg_restore --list < "$dump" > /dev/null
```

Teste a recuperação em um banco separado, com espaço suficiente. O comando para se o banco de teste já existir. Esse banco contém dados privados e deve ficar sob os mesmos controles de acesso.

```bash
testdb="restore_$(date -u +%Y%m%d%H%M%S)"
docker compose --env-file .env.pixi -f compose.pixi.yml exec -T postgres sh -c 'createdb -U "$POSTGRES_USER" "$1"' sh "$testdb"
docker compose --env-file .env.pixi -f compose.pixi.yml exec -T postgres sh -c 'pg_restore --exit-on-error --no-owner --no-acl -U "$POSTGRES_USER" -d "$1"' sh "$testdb" < "$dump"
docker compose --env-file .env.pixi -f compose.pixi.yml exec -T postgres sh -c 'psql -X -v ON_ERROR_STOP=1 -U "$POSTGRES_USER" -d "$1"' sh "$testdb" <<'SQL'
SELECT count(*) FROM member."Accounts";
SELECT count(*) FROM player."Sys_Users_Detail";
SELECT count(*) FROM game."Shop_Goods";
SQL
```

Compare os totais com a origem e teste uma instalação isolada antes da troca. Guarde uma cópia criptografada fora da VPS. Preserve também uploads, recursos personalizados e configuração de produção em backups separados. O dump não contém esses arquivos. Nunca publique dumps, logs ou arquivos de ambiente no Git.
