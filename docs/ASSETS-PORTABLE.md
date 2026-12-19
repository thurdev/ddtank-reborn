# Como levar o cliente PixiJS para outra máquina

O clone traz o código do servidor, as ferramentas, os dados compactados de combate, as sementes do banco e parte da tradução em `apps/api/assets/flash`. Rode `git lfs pull` e `git lfs fsck` no clone para obter e conferir os binários rastreados. O LFS só recupera arquivos versionados.

## O que falta no clone

| Caminho relativo à raiz | Quando é usado | O que conferir |
|---|---|---|
| `apps/client/src/game` | Build do cliente e do avatar | `all.ts` e os módulos TypeScript gerados da mesma versão |
| `apps/client/public/assets` | Navegador, via servidor de arquivos ou CDN | `index.json`, `flash/loading/library.json`, `flash/ui/vietnam/swf/hall/library.json`, texturas e sons em `resource/` |
| `vendor/_assets/merged` | API em `/resource/` | Imagens dos itens e mapas, `flash/characterdefine.xml` |
| `vendor/DDTank41/Source Flash/FlashSV1` | API em `/flash/` | Modelo `config.xml`, XMLs de UI, textos e imagens, inclusive `ui/vietnam/xml/xml.png` |

O Vite do cliente usa `copyPublicDir: false`. O diretório `dist` sozinho deixa o jogo sem arte. Sirva a árvore exportada no endereço usado em `VITE_ASSETS_BASE_URL` durante o build. Evite montar um volume sobre o diretório dos scripts JS do Vite. A API combina os arquivos PT-BR versionados com os de `FLASH_DIR` e lê o modelo de configuração diretamente deste último. Sem ele, a rota pode responder HTTP 200 com um XML mínimo e o jogo ainda falhar.

## Transferir a versão atual

Use a máquina que já tem os quatro diretórios funcionais. Registre a revisão obtida com `git rev-parse HEAD` e confira os ajustes locais necessários. Na raiz, com Node 24 e um destino novo fora do repositório, execute:

```sh
node scripts/pack-pixi.mjs --check
node scripts/pack-pixi.mjs ../ddtank-pixi-privado
```

O primeiro comando valida as entradas sem copiar arquivos. Use pastas físicas, sem links ou junções. O segundo gera o pacote e o manifesto `pixi-private.sha256`. Revise o manifesto antes da transferência. O filtro usa os imports de `all.ts`, o índice de bibliotecas e padrões de caminho. Ele não identifica informações privadas dentro de um arquivo permitido. Confira em especial imagens, textos, XMLs e alterações locais em TypeScript. Mantenha os originais em separado para futuras exportações.

Exemplo para Bash em Linux ou WSL, depois da revisão. Use um clone limpo da mesma revisão na VPS, com as quatro árvores de destino ausentes. Ajuste usuário, host e diretório. Confira a simulação antes da segunda chamada.

```sh
rsync -rnvi --exclude=/pixi-private.sha256 -e ssh ../ddtank-pixi-privado/ deploy@vps:/srv/ddtank/
rsync -rvi --exclude=/pixi-private.sha256 -e ssh ../ddtank-pixi-privado/ deploy@vps:/srv/ddtank/
rsync -rnci --exclude=/pixi-private.sha256 -e ssh ../ddtank-pixi-privado/ deploy@vps:/srv/ddtank/
```

A barra final copia o conteúdo do pacote. A última chamada compara o conteúdo dos arquivos e deve terminar sem diferenças. Monte os dados estáticos somente para leitura. Gere os segredos de cada ambiente no destino. Mantenha fora da transferência os originais completos de `vendor`, arquivos de ambiente, usuários, uploads, backups, logs, capturas, relatórios e históricos pessoais.

## Regenerar em máquina de preparação

Se não houver pacote pronto, obtenha os insumos autorizados da revisão correspondente. A [base 4.1](https://github.com/pnkl1999/DDTank41) fornece o AS3 em `Source Flash/src` e o cliente compilado em `Source Flash/FlashSV1`. Os recursos mesclados vêm de pacotes separados. Consulte [a pesquisa de cobertura](../research/assets/00-assets.md). A cópia filtrada de produção não contém todos os originais necessários para regenerar.

1. Trabalhe **em outro clone**, com Git LFS, Node 24 e pnpm 11. Preserve a árvore atual. O transpilador reescreve módulos e remove saídas antigas. Se houver `.frozen`, preserve o código editado. Não use `--force`.
2. Para montar um pacote a partir das pastas `Resource`, use [build-pack.mjs](../research/assets/build-pack.mjs) com `--pack` repetido em ordem de prioridade e `--out` apontando para um **destino novo e descartável**. O script apaga o destino ao iniciar e pode criar hard links. Nunca o execute sobre um pacote existente. Confira o manifesto e disponibilize o resultado como `vendor/_assets/merged` no clone de preparação. O exportador de música precisa da pasta `sound` com FLVs.
3. Instale Java, FFDec em `vendor/_tools/ffdec/ffdec-cli.jar` e FFmpeg no PATH. A partir da raiz, use:

```sh
pnpm install --frozen-lockfile
pnpm exec tsx tools/as3-to-ts/src/main.ts
cd tools/swf-export
npm ci
../../node_modules/.bin/tsx src/main.ts --set all --jobs 3
../../node_modules/.bin/tsx src/sounds.ts
```

4. Confira os patches aplicados, `TRANSPILE-REPORT.md`, `EXPORT-REPORT.txt` e as falhas de áudio. O exportador pode terminar mesmo com falhas individuais. Confira se cada entrada de `index.json` aponta para uma biblioteca real e teste no Linux, onde a capitalização importa. Compare com a versão funcional antes de empacotar. Veja [arte e sons](client-pixi/ASSETS.md).

## O que pode ser compartilhado

Versione scripts, documentação e configurações de exemplo revisadas. Mantenha o pacote privado e com acesso controlado. Verifique a autorização para distribuir cada fonte, arte, música e tradução antes de publicar no Git, em imagens, no jogo ou em CDN. O navegador consegue baixar os recursos servidos ao jogador. Consulte a [licença do projeto](../LICENSE) e os [avisos de terceiros](../THIRD_PARTY_NOTICES.md). As licenças desses componentes não demonstram a origem de todos os pacotes externos.
