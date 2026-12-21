// Gerado de `com/hurlant/math/MontgomeryReduction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IReduction } from "./IReduction";
import { BigInteger } from "./BigInteger";

export class MontgomeryReduction {
  declare um: number;
  declare mp: number;
  declare mph: number;
  declare mpl: number;
  declare mt2: number;
  declare m: BigInteger;

  constructor(m: BigInteger) {
    $init(this);
    this.m = m;
    this.mp = m.invDigit();
    this.mpl = this.mp & 32767;
    this.mph = this.mp >> 15;
    this.um = (1 << BigInteger.DB - 15) - 1;
    this.mt2 = 2 * m.t;
  }

  mulTo(x: BigInteger, y: BigInteger, r: BigInteger): void {
    x.multiplyTo(y, r);
    this.reduce(r);
  }

  revert(x: BigInteger): BigInteger {
    var r: BigInteger = null;
    r = new BigInteger();
    x.copyTo(r);
    this.reduce(r);
    return r;
  }

  convert(x: BigInteger): BigInteger {
    var r: BigInteger = null;
    r = new BigInteger();
    x.abs().dlShiftTo(this.m.t, r);
    r.divRemTo(this.m, null, r);
    if (x.s < 0 && r.compareTo(BigInteger.ZERO) > 0) {
      this.m.subTo(r, r);
    }
    return r;
  }

  reduce(x: BigInteger): void {
    var i: number = 0;
    var j: number = 0;
    var u0: number = 0;
    while (x.t <= this.mt2) {
      var _loc5_: any = x.t++;
      x.a[_loc5_] = 0;
    }
    for (i = 0; i < this.m.t; i++) {
      j = x.a[i] & 32767;
      u0 = j * this.mpl + ((j * this.mph + (x.a[i] >> 15) * this.mpl & this.um) << 15) & BigInteger.DM;
      j = i + this.m.t;
      x.a[j] += this.m.am(0, u0, x, i, 0, this.m.t);
      while (x.a[j] >= BigInteger.DV) {
        x.a[j] -= BigInteger.DV;
        ++x.a[++j];
      }
    }
    x.clamp();
    x.drShiftTo(this.m.t, x);
    if (x.compareTo(this.m) >= 0) {
      x.subTo(this.m, x);
    }
  }

  sqrTo(x: BigInteger, r: BigInteger): void {
    x.squareTo(r);
    this.reduce(r);
  }

}
$class(MontgomeryReduction, "com.hurlant.math.MontgomeryReduction", {
  implements: [IReduction],
  fields(this: MontgomeryReduction) {
    this.um ??= 0;
    this.mp ??= 0;
    this.mph ??= 0;
    this.mpl ??= 0;
    this.mt2 ??= 0;
    this.m ??= null;
  },
});
