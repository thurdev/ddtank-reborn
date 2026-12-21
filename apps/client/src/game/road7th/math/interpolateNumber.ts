// Gerado de `road7th/math/interpolateNumber.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */

export function interpolateNumber(param1: number, param2: number, param3: number, param4: number, param5: number): number {
  param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5;
  return (param5 - param1) * (param4 - param2) / (param3 - param1) + param2;
}
