// Gerado de `road7th/math/randRange.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */

export function randRange(param1: number, param2: number): number {
  param1 = +param1; param2 = +param2;
  return Math.random() * (param2 - param1) + param1;
}
