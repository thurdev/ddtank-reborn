// Gerado de `com/hurlant/math/IReduction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { BigInteger } from "./BigInteger";

export interface IReduction {
  convert(param1: BigInteger): BigInteger;
  revert(param1: BigInteger): BigInteger;
  reduce(param1: BigInteger): void;
  sqrTo(param1: BigInteger, param2: BigInteger): void;
  mulTo(param1: BigInteger, param2: BigInteger, param3: BigInteger): void;
}
export const IReduction = $interface("com.hurlant.math.IReduction");
