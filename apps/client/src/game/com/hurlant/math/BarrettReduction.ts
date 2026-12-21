// Gerado de `com/hurlant/math/BarrettReduction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { IReduction } from "./IReduction";
import { BigInteger } from "./BigInteger";

export class BarrettReduction {
  declare r2: BigInteger;
  declare q3: BigInteger;
  declare mu: BigInteger;
  declare m: BigInteger;

  constructor(m: BigInteger) {
    $init(this);
    this.r2 = new BigInteger();
    this.q3 = new BigInteger();
    BigInteger.ONE.dlShiftTo(2 * m.t, this.r2);
    this.mu = this.r2.divide(m);
    this.m = m;
  }

  reduce(lx: BigInteger): void {
    var x: BigInteger = null;
    x = $as(lx, BigInteger);
    x.drShiftTo(this.m.t - 1, this.r2);
    if (x.t > this.m.t + 1) {
      x.t = this.m.t + 1;
      x.clamp();
    }
    this.mu.multiplyUpperTo(this.r2, this.m.t + 1, this.q3);
    this.m.multiplyLowerTo(this.q3, this.m.t + 1, this.r2);
    while (x.compareTo(this.r2) < 0) {
      x.dAddOffset(1, this.m.t + 1);
    }
    x.subTo(this.r2, x);
    while (x.compareTo(this.m) >= 0) {
      x.subTo(this.m, x);
    }
  }

  revert(x: BigInteger): BigInteger {
    return x;
  }

  convert(x: BigInteger): BigInteger {
    var r: BigInteger = null;
    if (x.s < 0 || x.t > 2 * this.m.t) {
      return x.mod(this.m);
    }
    if (x.compareTo(this.m) < 0) {
      return x;
    }
    r = new BigInteger();
    x.copyTo(r);
    this.reduce(r);
    return r;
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
$class(BarrettReduction, "com.hurlant.math.BarrettReduction", {
  implements: [IReduction],
  fields(this: BarrettReduction) {
    this.r2 ??= null;
    this.q3 ??= null;
    this.mu ??= null;
    this.m ??= null;
  },
});
