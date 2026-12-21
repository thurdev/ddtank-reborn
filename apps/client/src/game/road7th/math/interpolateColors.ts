// Gerado de `road7th/math/interpolateColors.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { uint } from "@ddt/flash/as3";

export function interpolateColors(param1: number, param2: number, param3: number): number {
  param1 >>>= 0; param2 >>>= 0; param3 = +param3;
  var _loc4_: number = 1 - param3;
  var _loc5_: number = uint(Math.round((param1 >>> 16 & 255) * param3 + (param2 >>> 16 & 255) * _loc4_));
  var _loc6_: number = uint(Math.round((param1 >>> 8 & 255) * param3 + (param2 >>> 8 & 255) * _loc4_));
  var _loc7_: number = uint(Math.round((param1 & 255) * param3 + (param2 & 255) * _loc4_));
  var _loc8_: number = uint(Math.round((param1 >>> 24 & 255) * param3 + (param2 >>> 24 & 255) * _loc4_));
  return uint(_loc8_ << 24 | _loc5_ << 16 | _loc6_ << 8 | _loc7_);
}
