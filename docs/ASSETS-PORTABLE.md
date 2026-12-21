# Onde baixar os recursos do PixiJS

O Git traz o cliente TypeScript congelado em `apps/client/src/game`, o servidor, as sementes do banco, os dados de combate e parte da tradução. O pacote público da [release pixi-assets-v1](https://github.com/thurdev/ddtank-reborn/releases/tag/pixi-assets-v1) complementa o clone com três diretórios filtrados. A instalação dispensa Java, FFDec, FFmpeg, o código AS3 original e a pasta completa de `vendor`.

## Instalação em um clone novo

Você pode hospedar os recursos do projeto no seu servidor. Veja a [declaração do mantenedor e as permissões de uso](../ASSETS-LICENSE.md).

Instale Node 24, Git LFS e `tar`. Na raiz do projeto, execute:

```sh
git lfs pull
git lfs fsck
node scripts/fetch-pixi.mjs
node scripts/pack-pixi.mjs --check
```

O LFS recupera os binários versionados. O instalador baixa o pacote e verifica o SHA-256. Os três diretórios abaixo precisam estar ausentes antes do download. O último comando valida a estrutura do cliente e as bibliotecas locais.

| Caminho relativo à raiz | Quando é usado | O que conferir |
|---|---|---|
| `apps/client/public/assets` | Navegador, via servidor de arquivos ou CDN | `index.json`, `flash/loading/library.json`, `flash/ui/vietnam/swf/hall/library.json`, texturas e sons em `resource/` |
| `vendor/_assets/merged` | API em `/resource/` | Imagens dos itens e mapas, `flash/characterdefine.xml` |
| `vendor/DDTank41/Source Flash/FlashSV1` | API em `/flash/` | Modelo `config.xml`, XMLs de UI, textos e imagens, inclusive `ui/vietnam/xml/xml.png` |

O Vite do cliente usa `copyPublicDir: false`. O diretório `dist` sozinho deixa o jogo sem arte. Sirva a árvore exportada no endereço usado em `VITE_ASSETS_BASE_URL` durante o build. Evite montar um volume sobre o diretório dos scripts JS do Vite. A API combina os arquivos PT-BR versionados com os de `FLASH_DIR` e lê o modelo de configuração diretamente deste último. Sem ele, a rota pode responder HTTP 200 com um XML mínimo e o jogo ainda falhar.

## Se já há arquivos na máquina

- **Recursos instalados** — rode somente `node scripts/pack-pixi.mjs --check`. Se passar, siga para [Docker local ou VPS](VPS-PIXI.md).
- **Destino já existe ou faltam arquivos** — preserve os dados locais e repita a instalação em outro clone limpo. Evite misturar versões ou substituir os módulos TypeScript do Git.
- **SHA-256 divergente** — interrompa a instalação. Confira se está usando a revisão correta do repositório e repita o download com o script correspondente. Não desative a verificação.
- **Faltou um módulo de `apps/client/src/game`** — confira a revisão do Git. O download de arte não altera o TypeScript. Nunca use o transpilador para reparar o clone.
- **Jogo sem arte** — teste o índice e uma biblioteca no navegador. No Compose PixiJS, use `/art/index.json` e `/art/flash/loading/library.json` no domínio do cliente. Confira se a resposta contém JSON. Um fallback para HTML também pode retornar HTTP 200.

## Manutenção da distribuição

Esta seção é para quem prepara novas versões. Os originais completos de `vendor` permanecem privados. Use `node scripts/pack-pixi.mjs --list-assets` na máquina de preparação para revisar os caminhos filtrados destinados à release. O filtro não detecta conteúdo privado dentro de arquivos permitidos. Confira os textos, XMLs, imagens e sons. Exclua ambientes, segredos, backups, históricos pessoais, logs, capturas, usuários e uploads. O modo de cópia para pasta externa do empacotador inclui também o TypeScript e um manifesto privado. Não publique essa cópia e não a aplique sobre outro clone.

### Reexportar arte a partir dos originais

A [base 4.1](https://github.com/pnkl1999/DDTank41) fornece o AS3 em `Source Flash/src` e o cliente compilado em `Source Flash/FlashSV1`. Os recursos mesclados vêm de pacotes separados. Consulte [a pesquisa de cobertura](../research/assets/00-assets.md). A cópia filtrada de produção não contém todos os originais necessários para regenerar.

1. Trabalhe **em outro clone**, com Git LFS, Node 24 e pnpm 11. Preserve o TypeScript versionado. Para reexportar a arte, use apenas as ferramentas de recursos.
2. Para montar um pacote a partir das pastas `Resource`, use [build-pack.mjs](../research/assets/build-pack.mjs) com `--pack` repetido em ordem de prioridade e `--out` apontando para um **destino novo e descartável**. O script apaga o destino ao iniciar e pode criar hard links. Nunca o execute sobre um pacote existente. Confira o manifesto e disponibilize o resultado como `vendor/_assets/merged` no clone de preparação. O exportador de música precisa da pasta `sound` com FLVs.
3. Instale Java, FFDec em `vendor/_tools/ffdec/ffdec-cli.jar` e FFmpeg no PATH. A partir da raiz, use:

```sh
pnpm install --frozen-lockfile
cd tools/swf-export
npm ci
../../node_modules/.bin/tsx src/main.ts --set all --jobs 3
../../node_modules/.bin/tsx src/sounds.ts
```

4. Confira `EXPORT-REPORT.txt` e as falhas de áudio. O exportador pode terminar mesmo com falhas individuais. Rode novamente `node scripts/pack-pixi.mjs --check` na raiz e teste no Linux, onde a capitalização importa. Veja [arte e sons](client-pixi/ASSETS.md).

Consulte a [licença do projeto](../LICENSE) e os [avisos de terceiros](../THIRD_PARTY_NOTICES.md) ao preparar novas versões.
