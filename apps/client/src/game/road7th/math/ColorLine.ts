// Gerado de `road7th/math/ColorLine.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { XLine } from "./XLine";
import { interpolateColors } from "./interpolateColors";
import type { Point } from "@ddt/flash/geom/Point";

export class ColorLine extends XLine {
  constructor() {
    super();
  }

  interpolate(param1: number): number {
    param1 = +param1;
    var _loc2_: Point = null;
    var _loc3_: Point = null;
    var _loc4_: number = 0;
    if (!this.fix) {
      _loc4_ = 1;
      while (_loc4_ < this.list.length) {
        _loc3_ = this.list[_loc4_];
        _loc2_ = this.list[_loc4_ - 1];
        if (_loc3_.x > param1) {
          break;
        }
        _loc4_++;
      }
      return interpolateColors(_loc2_.y, _loc3_.y, 1 - (param1 - _loc2_.x) / (_loc3_.x - _loc2_.x));
    }
    return this.fixValue;
  }

}
$class(ColorLine, "road7th.math.ColorLine");
