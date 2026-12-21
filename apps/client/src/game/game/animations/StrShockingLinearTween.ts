// Gerado de `game/animations/StrShockingLinearTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { StrLinearTween } from "./StrLinearTween";
import type { TweenObject } from "./TweenObject";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Point } from "@ddt/flash/geom/Point";

export class StrShockingLinearTween extends StrLinearTween {
  declare shockingX: number;
  declare shockingY: number;
  declare shockingFreq: number;
  declare life: number;

  constructor(param1: TweenObject = null) {
    super(param1);
    this.life = 0;
  }

  get type(): string {
    return "StrShockingLinearTween";
  }

  copyPropertyFromData(param1: TweenObject): void {
    this.shockingX = int(param1.shockingX);
    this.shockingY = int(param1.shockingY);
    this.duration = param1.duration;
    this.target = param1.target;
    this.speed = param1.speed;
  }

  update(param1: DisplayObject): Point {
    var _loc2_: Point = super.update(param1);
    if (!_loc2_) {
      return null;
    }
    if (this.life == this.duration) {
      this._isFinished = true;
      return _loc2_;
    }
    if (this.life == 0) {
      _loc2_.x += this.shockingX;
      this.shockingX = -this.shockingX;
      _loc2_.y += this.shockingY;
      this.shockingY = -this.shockingY;
    }
    ++this.life;
    if (this.life % this.shockingFreq == 0) {
      _loc2_.x += this.shockingX * 2;
      this.shockingX = -this.shockingX;
      _loc2_.y += this.shockingY * 2;
      this.shockingY = -this.shockingY;
    }
    return _loc2_;
  }

  get propertysNeed(): any[] {
    return ["target", "speed", "shockingX", "shockingY", "shockingFreq"];
  }

}
$class(StrShockingLinearTween, "game.animations.StrShockingLinearTween", {
  fields(this: StrShockingLinearTween) {
    this.shockingX ??= 0;
    this.shockingY ??= 0;
    this.shockingFreq = 1;
    this.life ??= 0;
  },
  describe: "a:type:String:readonly",
});
