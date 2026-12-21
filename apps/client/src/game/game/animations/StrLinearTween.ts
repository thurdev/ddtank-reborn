// Gerado de `game/animations/StrLinearTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseStageTween } from "./BaseStageTween";
import { Point } from "@ddt/flash/geom/Point";
import type { TweenObject } from "./TweenObject";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class StrLinearTween extends BaseStageTween {
  declare _speed: number;
  declare _duration: number;

  constructor(param1: TweenObject = null) {
    super(param1);
  }

  get type(): string {
    return "StrLinearTween";
  }

  update(param1: DisplayObject): Point {
    if (!this._prepared) {
      return null;
    }
    var _loc2_: Point = new Point(param1.x, param1.y);
    var _loc3_: Point = new Point(this.target.x - param1.x, this.target.y - param1.y);
    if (_loc3_.length >= this.speed) {
      _loc3_.normalize(this.speed);
      _loc2_.x += _loc3_.x;
      _loc2_.y += _loc3_.y;
    }
    else {
      _loc2_ = this.target;
    }
    return _loc2_;
  }

  set speed(param1: number) {
    param1 |= 0;
    this._speed = param1;
  }

  get speed(): number {
    return this._speed;
  }

  set duration(param1: number) {
    param1 |= 0;
    this._duration = param1;
  }

  get duration(): number {
    return this._duration;
  }

  get propertysNeed(): any[] {
    return ["target", "speed", "duration"];
  }

}
$class(StrLinearTween, "game.animations.StrLinearTween", {
  fields(this: StrLinearTween) {
    this._speed = 1;
    this._duration = 0;
  },
  describe: "a:type:String:readonly;a:speed:int:readwrite;a:duration:int:readwrite",
});
