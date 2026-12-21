// Gerado de `game/animations/BaseSetCenterAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, Class, int } from "@ddt/flash/as3";
import { BaseAnimate } from "./BaseAnimate";
import { Point } from "@ddt/flash/geom/Point";
import { TweenObject } from "./TweenObject";
import { StageTweenStrategys } from "./StageTweenStrategys";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import type { BaseStageTween } from "./BaseStageTween";
import type { AnimationSet } from "./AnimationSet";
import type { MapView } from "../view/map/MapView";

export class BaseSetCenterAnimation extends BaseAnimate {
  declare _target: Point;
  declare _life: number;
  declare _directed: boolean;
  declare _speed: number;
  declare _moveSpeed: number;
  declare _tween: BaseStageTween;

  constructor(param1: number, param2: number, param3: number = 0, param4: boolean = false, param5: number = 0, param6: number = 4, param7: any = null) {
    param1 = +param1; param2 = +param2; param3 |= 0; param5 |= 0; param6 |= 0;
    var _loc8_: TweenObject = null;
    super();
    _loc8_ = new TweenObject(param7);
    this._target = new Point(param1, param2);
    _loc8_.target = this._target;
    var _loc9_: string = StageTweenStrategys.getTweenClassNameByShortName(_loc8_.strategy);
    this._finished = false;
    this._life = param3;
    this._level = param5;
    if (param7 && param7.priority != null) {
      this._level = int(param7.priority);
    }
    if (param7 && param7.duration != null) {
      this._life = int(param7.duration);
    }
    this._directed = param4;
    this._speed = param6;
    var _loc10_: any = $as(getDefinitionByName(_loc9_), "Class");
    this._tween = new _loc10_(_loc8_);
  }

  canAct(): boolean {
    if (this._finished) {
      return false;
    }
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
      this.finished();
    }
    if (!this._finished && this._life > 0) {
      if (!this._directed) {
        this._tween.target = this._target;
        _loc2_ = this._tween.update(param1);
        param1.x = _loc2_.x;
        param1.y = _loc2_.y;
        if (this._tween.isFinished) {
          this.finished();
        }
      }
      else {
        param1.x = this._target.x;
        param1.y = this._target.y;
        this.finished();
      }
      param1.setExpressionLoction();
      return true;
    }
    return false;
  }

  finished(): void {
    this._finished = true;
  }

}
$class(BaseSetCenterAnimation, "game.animations.BaseSetCenterAnimation", {
  fields(this: BaseSetCenterAnimation) {
    this._target ??= null;
    this._life ??= 0;
    this._directed ??= false;
    this._speed ??= 0;
    this._moveSpeed = 4;
    this._tween ??= null;
  },
});
