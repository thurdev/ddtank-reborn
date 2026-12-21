// Gerado de `game/animations/ShockingSetCenterAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseSetCenterAnimation } from "./BaseSetCenterAnimation";
import { Point } from "@ddt/flash/geom/Point";
import type { MapView } from "../view/map/MapView";

export class ShockingSetCenterAnimation extends BaseSetCenterAnimation {
  declare _shocking: number;
  declare _shockDelay: number;
  declare _x: number;
  declare _y: number;

  constructor(param1: number, param2: number, param3: number = 165, param4: boolean = false, param5: number = 0, param6: number = 12) {
    param1 = +param1; param2 = +param2; param3 |= 0; param5 |= 0; param6 |= 0;
    super(param1, param2, param3, false, param5, 48);
    this._shocking = param6;
    this._shockDelay = 0;
  }

  shockingOffset(): number {
    return Math.random() * this._shocking * 2 - this._shocking;
  }

  update(param1: MapView): boolean {
    var _loc2_: Point = null;
    --this._life;
    if (this._life < 0) {
      this._finished = true;
    }
    if (!this._finished) {
      _loc2_ = new Point(this._target.x - param1.x, this._target.y - param1.y);
      if (_loc2_.length > 192) {
        param1.x += _loc2_.x / 48;
        param1.y += _loc2_.y / 48;
      }
      else if (_loc2_.length >= 4) {
        _loc2_.normalize(4);
        param1.x += _loc2_.x;
        param1.y += _loc2_.y;
      }
      else if (_loc2_.length >= 1) {
        param1.x += _loc2_.x;
        param1.y += _loc2_.y;
      }
      if (this._life % 2) {
        this._shocking = -this._shocking;
        param1.y += this._shocking;
      }
      return true;
    }
    return false;
  }

}
$class(ShockingSetCenterAnimation, "game.animations.ShockingSetCenterAnimation", {
  fields(this: ShockingSetCenterAnimation) {
    this._shocking ??= 0;
    this._shockDelay ??= 0;
    this._x ??= NaN;
    this._y ??= NaN;
  },
});
