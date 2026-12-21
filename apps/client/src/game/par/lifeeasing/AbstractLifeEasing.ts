// Gerado de `par/lifeeasing/AbstractLifeEasing.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";
import { XLine } from "../../road7th/math/XLine";
import type { ColorLine } from "../../road7th/math/ColorLine";

export class AbstractLifeEasing {
  declare vLine: XLine;
  declare rvLine: XLine;
  declare spLine: XLine;
  declare sizeLine: XLine;
  declare weightLine: XLine;
  declare alphaLine: XLine;
  declare colorLine: ColorLine;

  constructor() {
    $init(this);
  }

  easingVelocity(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return param1 * this.vLine.interpolate(param2);
  }

  easingRandomVelocity(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return param1 * this.rvLine.interpolate(param2);
  }

  easingSize(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return param1 * this.sizeLine.interpolate(param2);
  }

  easingSpinVelocity(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return param1 * this.spLine.interpolate(param2);
  }

  easingWeight(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return param1 * this.weightLine.interpolate(param2);
  }

  easingColor(param1: number, param2: number): number {
    param1 >>>= 0; param2 = +param2;
    if (this.colorLine) {
      return uint(this.colorLine.interpolate(param2));
    }
    return param1;
  }

  easingApha(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return param1 * this.alphaLine.interpolate(param2);
  }

}
$class(AbstractLifeEasing, "par.lifeeasing.AbstractLifeEasing", {
  fields(this: AbstractLifeEasing) {
    this.vLine ??= null;
    this.rvLine ??= null;
    this.spLine ??= null;
    this.sizeLine ??= null;
    this.weightLine ??= null;
    this.alphaLine ??= null;
    this.colorLine ??= null;
    this.vLine = new XLine();
    this.rvLine = new XLine();
    this.spLine = new XLine();
    this.sizeLine = new XLine();
    this.weightLine = new XLine();
    this.alphaLine = new XLine();
  },
  describe: "v:vLine:road7th.math::XLine;v:rvLine:road7th.math::XLine;v:spLine:road7th.math::XLine;v:sizeLine:road7th.math::XLine;v:weightLine:road7th.math::XLine;v:alphaLine:road7th.math::XLine;v:colorLine:road7th.math::ColorLine",
});
