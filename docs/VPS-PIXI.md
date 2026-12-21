# Instalar o PixiJS em Docker Linux

O arquivo `compose.pixi.yml` sobe PostgreSQL 17, API e game em Node 24, site, admin e cliente PixiJS servidos pelo Caddy. Um canal, sem Redis, C#, IIS, SQL Server ou Ruffle. O navegador continua usando os endpoints de compatibilidade do 4.1. O código do cliente já vem no Git em `apps/client/src/game`. Os três diretórios de recursos são distribuídos pela [release pixi-assets-v1](https://github.com/thurdev/ddtank-reborn/releases/tag/pixi-assets-v1).

## Preparar os arquivos

Use Git LFS, Node 24, `tar` e Docker com Compose v2 ou superior. O pnpm roda dentro das imagens. Em Windows, use contêineres Linux. Para a VPS, prefira Linux amd64. Reserve espaço para download, extração, imagens, cache de build e backups.

Na raiz de um **clone novo**, execute:

```bash
git lfs pull
git lfs fsck
node scripts/fetch-pixi.mjs
node scripts/pack-pixi.mjs --check
```

O instalador verifica o SHA-256 e requer os três destinos ausentes. Se os recursos já estão na máquina, rode somente `node scripts/pack-pixi.mjs --check` para validá-los. Se estiverem incompletos, preserve os arquivos existentes e use outro clone limpo. Veja [os caminhos e a solução de problemas](ASSETS-PORTABLE.md). Não execute o transpilador sobre o cliente versionado.

## Configurar uma vez no destino

Para um teste restrito à própria máquina, rode `node scripts/init-pixi.mjs --local`. Abra [site](http://localhost:18080), [admin](http://localhost:18081) e [cliente](http://localhost:18082) após a subida. Entre no jogo pelo site.

Na VPS, aponte três nomes DNS para o servidor e libere TCP 80 e 443 para o Caddy. Use nomes reais na ordem site, cliente e painel. Confira conflito de portas com qualquer proxy existente antes de subir.

```bash
node scripts/init-pixi.mjs jogo.exemplo.com cliente.exemplo.com admin.exemplo.com
```

Escolha apenas um modo por instalação. O comando cria `.env.pixi` e recusa sobrescrita. Guarde cópia privada fora do repositório. O cliente recebe apenas o módulo público no build. O gerador mantém RSA de 1024 bits por compatibilidade com o protocolo legado. Mantenha HTTPS/WSS na VPS. Alterações da chave exigem atualizar as duas aplicações e recompilar o cliente. Trocar a senha no arquivo não altera a senha de um volume Postgres existente.

## Subir e conferir

```bash
docker compose --env-file .env.pixi -f compose.pixi.yml config -q
docker compose --env-file .env.pixi -f compose.pixi.yml up -d --build --wait
node --env-file=.env.pixi scripts/check-pixi.mjs
```

A primeira inicialização pode demorar vários minutos enquanto a API indexa os recursos, especialmente no Docker Desktop com volumes do Windows. O teste consulta a API, recursos, CORS, canal, site, painel, avatar, chave pública no JS e negociação WebSocket. Na VPS, aguarde o DNS e os certificados antes do teste. Use `config -q` para evitar imprimir segredos. O Caddy expõe o jogo em `/ws` e os assets em `/art/` no host do cliente. Os volumes preservam banco, uploads e estado do Caddy. Para parar, use `docker compose --env-file .env.pixi -f compose.pixi.yml down` sem remover volumes.

Siga [banco e primeiro administrador](VPS-DATABASE.md). Depois da primeira carga verificada, acrescente `DB_SEED_IF_EMPTY=false` ao arquivo privado e reaplique o Compose. O primeiro boot cria um banco novo. Contas, progresso e uploads anteriores precisam de migração própria.

## Ubuntu ARM64 e proxy existente, inclusive Easypanel

Confira `uname -m` na VPS. Para `aarch64`, use Docker Linux nativo e mantenha o lockfile do projeto. Evite forçar imagens amd64. A arte é a mesma para ambas as arquiteturas. Reserve espaço para cerca de 3,4 GB de arquivos compactados, 3,6 GB de recursos extraídos, imagens Docker e cache de build.

Se o painel já ocupa 80 e 443, use este fluxo **em vez do comando de subida padrão**. O proxy externo precisa terminar o HTTPS, aceitar WebSocket e conseguir acessar a mesma rede Docker do serviço Caddy. Confira a rede em `docker network ls`. Use uma rede compartilhada com o proxy que permita conectar contêineres externos. Não use a rede privada do PostgreSQL para essa finalidade.

1. Gere `.env.pixi` com os três domínios públicos e acrescente `EDGE_NETWORK=nome_real_da_rede`. Preserve as URLs públicas com HTTPS e WSS.
2. Na pasta do projeto na VPS, use Docker Compose com suporte a `!reset`. O segundo arquivo remove as portas publicadas pelo Caddy e conecta somente ele à rede do proxy.

```bash
docker compose --env-file .env.pixi -f compose.pixi.yml -f docker/edge.compose.yml config -q
docker compose --env-file .env.pixi -f compose.pixi.yml -f docker/edge.compose.yml up -d --build --wait
```

3. Configure os três destinos HTTP internos no proxy. Preserve o cabeçalho Host e encaminhe o upgrade de WebSocket em `/ws` no site.

| Domínio | Destino dentro da rede Docker |
|---|---|
| Site e API | `http://ddtank-pixi-edge:80` |
| Cliente PixiJS | `http://ddtank-pixi-edge:8082` |
| Painel administrativo | `http://ddtank-pixi-edge:8081` |

4. Rode `node --env-file=.env.pixi scripts/check-pixi.mjs` após configurar DNS e certificados. Mantenha os dois arquivos Compose nos comandos de atualização. O roteiro pressupõe que o painel aceita esses destinos internos. A instalação em Easypanel com hardware ARM64 real ainda precisa de validação.

## Antes de abrir ao público

Use o [plano de migração e QA](VPS-MIGRATION.md). Valide cadastro, avatar, hall, partida PvP, PvE, reconexão, persistência e restauração do backup. Restrinja o acesso ao painel antes de divulgar o endereço. Mantenha pagamentos desativados até validar o provedor. A configuração não publica Postgres, TCP do Flash, política 843 nem API interna do game.

Para revisão no Git, inclua apenas código, documentação e configurações de exemplo. Confira `git status --short` e `git diff --cached --name-only`. Exclua ambientes, chaves, pasta privada, dados pessoais, capturas, arquivos gerados e arte sem autorização. Não publique imagens de contêiner contendo o cliente ou recursos privados em registros públicos.
