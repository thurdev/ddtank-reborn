// Gerado de `com/hurlant/math/ClassicReduction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IReduction } from "./IReduction";
import type { BigInteger } from "./BigInteger";

export class ClassicReduction {
  declare m: BigInteger;

  constructor(m: BigInteger) {
    $init(this);
    this.m = m;
  }

  revert(x: BigInteger): BigInteger {
    return x;
  }

  reduce(x: BigInteger): void {
    x.divRemTo(this.m, null, x);
  }

  convert(x: BigInteger): BigInteger {
    if (x.s < 0 || x.compareTo(this.m) >= 0) {
      return x.mod(this.m);
    }
    return x;
  }

  sqrTo(x: BigInteger, r: BigInteger): void {
    x.squareTo(r);
    this.reduce(r);
  }

  mulTo(x: BigInteger, y: BigInteger, r: BigInteger): void {
    x.multiplyTo(y, r);
    this.reduce(r);
  }

}
$class(ClassicReduction, "com.hurlant.math.ClassicReduction", {
  implements: [IReduction],
  fields(this: ClassicReduction) {
    this.m ??= null;
  },
});
