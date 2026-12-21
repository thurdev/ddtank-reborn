// Gerado de `phy/maps/Ground.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { Tile } from "./Tile";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class Ground extends Tile {
  declare _bound: Rectangle;

  constructor(param1: BitmapData, param2: boolean) {
    super(param1, param2);
    this._bound = new Rectangle(0, 0, this.width, this.height);
  }

  IsEmpty(param1: number, param2: number): boolean {
    param1 |= 0; param2 |= 0;
    return this.GetAlpha(param1, param2) <= 150;
  }

  IsRectangleEmpty(param1: Rectangle): boolean {
    param1 = this._bound.intersection(param1);
    if (param1.width == 0 || param1.height == 0) {
      return true;
    }
    if (!this.IsXLineEmpty(param1.x, param1.y, param1.width)) {
      return false;
    }
    if (param1.height > 1) {
      if (!this.IsXLineEmpty(param1.x, param1.y + param1.height - 1, param1.width)) {
        return false;
      }
      if (!this.IsYLineEmtpy(param1.x, param1.y + 1, param1.height - 1)) {
        return false;
      }
      if (param1.width > 1 && !this.IsYLineEmtpy(param1.x + param1.width - 1, param1.y, param1.height - 1)) {
        return false;
      }
    }
    return true;
  }

  IsRectangeEmptyQuick(param1: Rectangle): boolean {
    param1 = this._bound.intersection(param1);
    if (this.IsEmpty(param1.right, param1.bottom) && this.IsEmpty(param1.left, param1.bottom) && this.IsEmpty(param1.right, param1.top) && this.IsEmpty(param1.left, param1.top)) {
      return true;
    }
    return false;
  }

  IsXLineEmpty(param1: number, param2: number, param3: number): boolean {
    param1 |= 0; param2 |= 0; param3 |= 0;
    param1 = param1 < 0 ? int(int(0)) : int(int(param1));
    param3 = param1 + param3 > this.width ? int(int(this.width - param1)) : int(int(param3));
    var _loc4_: number = 0;
    while (_loc4_ < param3) {
      if (!this.IsEmpty(param1 + _loc4_, param2)) {
        return false;
      }
      _loc4_++;
    }
    return true;
  }

  IsYLineEmtpy(param1: number, param2: number, param3: number): boolean {
    param1 |= 0; param2 |= 0; param3 |= 0;
    param2 = param2 < 0 ? int(int(0)) : int(int(param2));
    param3 = param2 + param3 > this.height ? int(int(this.height - param2)) : int(int(param3));
    var _loc4_: number = 0;
    while (_loc4_ < param3) {
      if (!this.IsEmpty(param1, param2 + _loc4_)) {
        return false;
      }
      _loc4_++;
    }
    return true;
  }

}
$class(Ground, "phy.maps.Ground", {
  fields(this: Ground) {
    this._bound ??= null;
  },
});
