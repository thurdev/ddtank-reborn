// Gerado de `road7th/game/animations/BaseSetCenterAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAnimate } from "./BaseAnimate";
import { Point } from "@ddt/flash/geom/Point";
import type { AnimationSet } from "./AnimationSet";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BaseSetCenterAnimation extends BaseAnimate {
  declare _target: Point;
  declare _life: number;
  declare _directed: boolean;
  declare _speed: number;
  declare _moveSpeed: number;

  constructor(cx: number, cy: number, life: number = 0, directed: boolean = false, level: number = 0, speed: number = 4, data: any = null) {
    cx = +cx; cy = +cy; life |= 0; level |= 0; speed |= 0;
    super();
    this._target = new Point(cx, cy);
    this._finished = false;
    this._life = life;
    this._level = level;
    this._directed = directed;
    this._speed = speed;
  }

  canAct(): boolean {
    return !this._finished || this._life >= 0;
  }

  prepare(aniset: AnimationSet): void {
    this._target.x = aniset.stageWidth / 2 - this._target.x;
    this._target.y = aniset.stageHeight / 2 - this._target.y;
    this._target.x = Number(this._target.x < aniset.minX ? Number(aniset.minX) : (this._target.x > 0 ? 0 : Number(this._target.x)));
    this._target.y = Number(this._target.y < aniset.minY ? Number(aniset.minY) : (this._target.y > 0 ? 0 : Number(this._target.y)));
  }

  update(movie: DisplayObject): boolean {
    var p: any = undefined;
    p = null;
    --this._life;
    if (!this._finished) {
      if (!this._directed) {
        p = new Point(this._target.x - movie.x, this._target.y - movie.y);
        if (this._speed > 0 && p.length > 48) {
          movie.x += p.x / this._speed;
          movie.y += p.y / this._speed;
          return true;
        }
        if (p.length > 48) {
          movie.x += p.x / this._moveSpeed;
          movie.y += p.y / this._moveSpeed;
        }
        else if (p.length >= 8) {
          p.normalize(8);
          movie.x += p.x;
          movie.y += p.y;
        }
        else {
          movie.x += p.x;
          movie.y += p.y;
          this._finished = true;
        }
      }
      else {
        movie.x = this._target.x;
        movie.y = this._target.y;
        this._finished = true;
      }
      return true;
    }
    return false;
  }

}
$class(BaseSetCenterAnimation, "road7th.game.animations.BaseSetCenterAnimation", {
  fields(this: BaseSetCenterAnimation) {
    this._target ??= null;
    this._life ??= 0;
    this._directed ??= false;
    this._speed ??= 0;
    this._moveSpeed = 4;
  },
});
