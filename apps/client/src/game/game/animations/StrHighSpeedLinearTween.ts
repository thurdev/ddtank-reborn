// Gerado de `game/animations/StrHighSpeedLinearTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseStageTween } from "./BaseStageTween";
import { Point } from "@ddt/flash/geom/Point";
import type { TweenObject } from "./TweenObject";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class StrHighSpeedLinearTween extends BaseStageTween {
  declare _speed: number;

  constructor(param1: TweenObject = null) {
    super(param1);
  }

  update(param1: DisplayObject): Point {
    if (!this._prepared) {
      return null;
    }
    var _loc2_: Point = new Point(param1.x, param1.y);
    var _loc3_: Point = new Point(this.target.x - param1.x, this.target.y - param1.y);
    if (_loc3_.length >= this._speed) {
      _loc3_.normalize(this._speed);
      _loc2_.x += _loc3_.x;
      _loc2_.y += _loc3_.y;
    }
    else {
      _loc2_ = this.target;
      this._isFinished = true;
    }
    return _loc2_;
  }

  get propertysNeed(): any[] {
    return ["target", "speed"];
  }

}
$class(StrHighSpeedLinearTween, "game.animations.StrHighSpeedLinearTween", {
  fields(this: StrHighSpeedLinearTween) {
    this._speed = 8;
  },
});
