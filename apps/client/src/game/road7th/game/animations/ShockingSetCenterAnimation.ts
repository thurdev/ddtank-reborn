// Gerado de `road7th/game/animations/ShockingSetCenterAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseSetCenterAnimation } from "./BaseSetCenterAnimation";
import { Point } from "@ddt/flash/geom/Point";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShockingSetCenterAnimation extends BaseSetCenterAnimation {
  declare _shocking: number;
  declare _shockDelay: number;
  declare _x: number;
  declare _y: number;

  constructor(cx: number, cy: number, life: number = 165, directed: boolean = false, level: number = 0, shocking: number = 12) {
    cx = +cx; cy = +cy; life |= 0; level |= 0; shocking |= 0;
    super(cx, cy, life, false, level, 48);
    this._shocking = shocking;
    this._shockDelay = 0;
  }

  shockingOffset(): number {
    return Math.random() * this._shocking * 2 - this._shocking;
  }

  update(movie: DisplayObject): boolean {
    var p: any = undefined;
    p = null;
    --this._life;
    if (this._life < 0) {
      this._finished = true;
    }
    if (!this._finished) {
      p = new Point(this._target.x - movie.x, this._target.y - movie.y);
      if (p.length > 192) {
        movie.x += p.x / 48;
        movie.y += p.y / 48;
      }
      else if (p.length >= 4) {
        p.normalize(4);
        movie.x += p.x;
        movie.y += p.y;
      }
      else if (p.length >= 1) {
        movie.x += p.x;
        movie.y += p.y;
      }
      if (Boolean(this._life % 2)) {
        this._shocking = -this._shocking;
        movie.y += this._shocking;
      }
      return true;
    }
    return false;
  }

}
$class(ShockingSetCenterAnimation, "road7th.game.animations.ShockingSetCenterAnimation", {
  fields(this: ShockingSetCenterAnimation) {
    this._shocking ??= 0;
    this._shockDelay ??= 0;
    this._x ??= NaN;
    this._y ??= NaN;
  },
});
