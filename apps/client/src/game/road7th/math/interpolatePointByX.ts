// Gerado de `road7th/math/interpolatePointByX.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import type { Point } from "@ddt/flash/geom/Point";

export function interpolatePointByX(param1: Point, param2: Point, param3: number): number {
  param3 = +param3;
  return (param3 - param1.x) * (param2.y - param1.y) / (param2.x - param1.x) + param1.y;
}
