// Gerado de `game/animations/NewHandAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseSetCenterAnimation } from "./BaseSetCenterAnimation";
import type { AnimationSet } from "./AnimationSet";
import type { MapView } from "../view/map/MapView";
import type { Point } from "@ddt/flash/geom/Point";

export class NewHandAnimation extends BaseSetCenterAnimation {
  constructor(param1: number, param2: number, param3: number = 0, param4: boolean = false, param5: number = 0, param6: number = 4, param7: any = null) {
    param1 = +param1; param2 = +param2; param3 |= 0; param5 |= 0; param6 |= 0;
    super(param1, param2, param3, param4, param5);
  }

  canAct(): boolean {
    if (this._life <= 0) {
      return false;
    }
    return true;
  }

  prepare(param1: AnimationSet): void {
    this._target.x = param1.stageWidth / 2 - this._target.x;
    this._target.y = param1.stageHeight / 2 - this._target.y;
    this._target.x = this._target.x < param1.minX ? Number(Number(param1.minX)) : (this._target.x > 0 ? Number(Number(0)) : Number(Number(this._target.x)));
    this._target.y = this._target.y < param1.minY ? Number(Number(param1.minY)) : (this._target.y > 0 ? Number(Number(0)) : Number(Number(this._target.y)));
  }

  update(param1: MapView): boolean {
    var _loc2_: Point = null;
    --this._life;
    if (this._life <= 0) {
      return false;
    }
    if (!this._directed) {
      this._tween.target = this._target;
      _loc2_ = this._tween.update(param1);
      param1.x = _loc2_.x;
      param1.y = _loc2_.y;
    }
    else {
      param1.x = this._target.x;
      param1.y = this._target.y;
    }
    return true;
  }

}
$class(NewHandAnimation, "game.animations.NewHandAnimation");
