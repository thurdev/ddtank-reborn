// Gerado de `game/animations/StrDefaultTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseStageTween } from "./BaseStageTween";
import { Point } from "@ddt/flash/geom/Point";
import type { TweenObject } from "./TweenObject";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class StrDefaultTween extends BaseStageTween {
  declare speed: number;

  constructor(param1: TweenObject = null) {
    super(param1);
  }

  get type(): string {
    return "StrDefaultTween";
  }

  copyPropertyFromData(param1: TweenObject): void {
    if (param1.target) {
      this.target = param1.target;
    }
    if (param1.speed) {
      this.speed = param1.speed;
    }
  }

  update(param1: DisplayObject): Point {
    if (!this._prepared) {
      return null;
    }
    var _loc2_: Point = new Point(param1.x, param1.y);
    var _loc3_: Point = new Point(this.target.x - param1.x, this.target.y - param1.y);
    if (_loc3_.length >= this.speed) {
      _loc3_.normalize(_loc3_.length / 16 * this.speed);
      _loc2_.x += _loc3_.x;
      _loc2_.y += _loc3_.y;
    }
    else {
      _loc2_.x += _loc3_.x;
      _loc2_.y += _loc3_.y;
      this._isFinished = true;
    }
    return _loc2_;
  }

  get propertysNeed(): any[] {
    return ["target", "speed"];
  }

}
$class(StrDefaultTween, "game.animations.StrDefaultTween", {
  fields(this: StrDefaultTween) {
    this.speed = 4;
  },
  describe: "a:type:String:readonly",
});
