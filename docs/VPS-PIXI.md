# Instalar o PixiJS em Docker Linux

O arquivo `compose.pixi.yml` sobe PostgreSQL 17, API e game em Node 24, site, admin e cliente PixiJS servidos pelo Caddy. Um canal, sem Redis, C#, IIS, SQL Server ou Ruffle. O navegador continua usando os endpoints de compatibilidade do 4.1. Cada instalação precisa de quatro árvores privadas. Clonar apenas o Git deixa o cliente incompleto.

## Preparar os arquivos

1. Use uma cópia limpa da revisão desejada com Git LFS, Docker com Compose v2 ou superior e Node 24. O pnpm roda dentro das imagens. Em Windows, use contêineres Linux. Para a VPS, prefira Linux amd64. Confira espaço livre para as imagens, cache de build, arte e backups.
2. Leia [como preparar os arquivos externos](ASSETS-PORTABLE.md). Na máquina de origem, confira `node scripts/pack-pixi.mjs --check`. O empacotador só copia para uma nova pasta externa quando recebe o caminho dela. Revise o conteúdo antes de qualquer envio. Não sincronize a pasta de trabalho inteira.
3. No destino, use o clone da mesma revisão com os quatro caminhos privados preenchidos. Na raiz, rode:

```bash
git lfs pull
git lfs fsck
node scripts/pack-pixi.mjs --check
# Se recebeu o pacote pelo empacotador, confira também os bytes
sha256sum --check --quiet pixi-private.sha256
```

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

## Antes de abrir ao público

Use o [plano de migração e QA](VPS-MIGRATION.md). Valide cadastro, avatar, hall, partida PvP, PvE, reconexão, persistência e restauração do backup. Restrinja o acesso ao painel antes de divulgar o endereço. Mantenha pagamentos desativados até validar o provedor. A configuração não publica Postgres, TCP do Flash, política 843 nem API interna do game.

Para revisão no Git, inclua apenas código, documentação e configurações de exemplo. Confira `git status --short` e `git diff --cached --name-only`. Exclua ambientes, chaves, pasta privada, dados pessoais, capturas, arquivos gerados e arte sem autorização. Não publique imagens de contêiner contendo o cliente ou recursos privados em registros públicos.
