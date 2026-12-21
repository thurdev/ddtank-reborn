# extra-src — AS3 que não está em `vendor/DDTank41/Source Flash/src`

Descompilado (FFDec) dos SWFs de inicialização, só como entrada do transpilador:

- `Loading.as`, `DDT_Loading.as`, `NormalLuncher.as`, `RegisterLuncher.as`, `SmallLoading.as`,
  `loading/MainLoading.as` — `DDT_Loading.swf` / `Loading.swf` (boot: config, login, tela de carregamento).
- `register/**` — `1.png` (criação de personagem).
- `road7th/**` etc. que não existem no núcleo — `3.png` (batalha tutorial do primeiro acesso).

Estes arquivos documentam a [conversão para TypeScript](../../../docs/client-pixi/TRANSPILADOR.md). O desenvolvimento atual usa diretamente o código congelado em `apps/client/src/game`.
