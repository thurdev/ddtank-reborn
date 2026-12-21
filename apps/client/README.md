# @ddt/client — cliente DDTank 4.1 em TypeScript + PixiJS

Cliente do jogo sem Flash: o AS3 original convertido pra TS (`tools/as3-to-ts`) rodando sobre
`@ddt/flash` (API do Flash reimplementada em PixiJS v8). Arte exportada dos SWFs por `tools/swf-export`.

O TypeScript de `src/game/` está congelado no Git. Edite os módulos diretamente. Na raiz de um clone novo, use `node scripts/fetch-pixi.mjs` para instalar a [arte e os recursos da API](../../docs/ASSETS-PORTABLE.md). Se já existem, valide com `node scripts/pack-pixi.mjs --check`. Para iniciar o jogo completo, siga [Docker local ou VPS](../../docs/VPS-PIXI.md).

```bash
pnpm --filter @ddt/client dev   # http://localhost:5180
```

Guia completo (rodar, arquitetura, debug, assets, pacotes, status): [docs/client-pixi/](../../docs/client-pixi/README.md).
