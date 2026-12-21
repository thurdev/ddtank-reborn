// Gerado de `com/hurlant/math/NullReduction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IReduction } from "./IReduction";
import type { BigInteger } from "./BigInteger";

export class NullReduction {
  constructor() {
    $init(this);
  }

  reduce(x: BigInteger): void {
  }

  revert(x: BigInteger): BigInteger {
    return x;
  }

  mulTo(x: BigInteger, y: BigInteger, r: BigInteger): void {
    x.multiplyTo(y, r);
  }

  convert(x: BigInteger): BigInteger {
    return x;
  }

  sqrTo(x: BigInteger, r: BigInteger): void {
    x.squareTo(r);
  }

}
$class(NullReduction, "com.hurlant.math.NullReduction", {
  implements: [IReduction],
});
