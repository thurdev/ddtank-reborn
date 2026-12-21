// Gerado de `equipretrieve/effect/GlowFilterAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { Event } from "@ddt/flash/events/Event";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class GlowFilterAnimation extends EventDispatcher {
  [$dynamicKey: string]: any;
  declare _blurFilter: GlowFilter;
  declare _view: DisplayObject;
  declare _movieArr: any[];
  declare _nowMovieID: number;
  declare _overHasFilter: boolean;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  start(param1: DisplayObject, param2: boolean = false, param3: number = 16711680, param4: number = 1.0, param5: number = 6.0, param6: number = 6.0, param7: number = 2, param8: number = 1, param9: boolean = false, param10: boolean = false): void {
    param3 >>>= 0; param4 = +param4; param5 = +param5; param6 = +param6; param7 = +param7; param8 |= 0;
    this._movieArr = new Array();
    this._blurFilter = new GlowFilter(param3, param4, param5, param6, param7, param8, param9, param10);
    this._view = param1;
    this._overHasFilter = param2;
  }

  addMovie(param1: number, param2: number, param3: number, param4: number = 2): void {
    param1 = +param1; param2 = +param2; param3 |= 0; param4 |= 0;
    var _loc5_: any = new Object();
    _loc5_.blurX = param1;
    _loc5_.blurY = param2;
    _loc5_.strength = param4;
    _loc5_.time = param3;
    _loc5_.blurSpeedX = 0;
    _loc5_.blurSpeedY = 0;
    this._movieArr.push(_loc5_);
  }

  movieStart(): void {
    if (this._movieArr == null || this._movieArr.length < 1 || this._view == null) {
      return;
    }
    this._nowMovieID = 0;
    this._refeshSpeed();
    this._view.addEventListener(Event.ENTER_FRAME, $m(this, "_inframe"));
  }

  _inframe(param1: Event): void {
    this._blurFilter.blurX += this._movieArr[this._nowMovieID].blurSpeedX;
    this._blurFilter.blurY += this._movieArr[this._nowMovieID].blurSpeedY;
    this._view.filters = [this._blurFilter];
    this._movieArr[this._nowMovieID].time -= 1;
    if (this._movieArr[this._nowMovieID].time == 0) {
      if (this._nowMovieID < this._movieArr.length - 1) {
        this._nowMovieID += 1;
        this._refeshSpeed();
      }
      else {
        this._view.removeEventListener(Event.ENTER_FRAME, $m(this, "_inframe"));
        this._movieOver();
      }
    }
  }

  _refeshSpeed(): void {
    this._movieArr[this._nowMovieID].blurSpeedX = (this._movieArr[this._nowMovieID].blurX - this._blurFilter.blurX) / this._movieArr[this._nowMovieID].time;
    this._movieArr[this._nowMovieID].blurSpeedY = (this._movieArr[this._nowMovieID].blurY - this._blurFilter.blurY) / this._movieArr[this._nowMovieID].time;
  }

  _movieOver(): void {
    if (this._overHasFilter == false) {
      this._view.filters = null;
    }
    this._blurFilter = null;
    this._view = null;
    this._movieArr = null;
    this._nowMovieID = 0;
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

}
$class(GlowFilterAnimation, "equipretrieve.effect.GlowFilterAnimation", {
  fields(this: GlowFilterAnimation) {
    this._blurFilter ??= null;
    this._view ??= null;
    this._movieArr ??= null;
    this._nowMovieID = 0;
    this._overHasFilter ??= false;
  },
  dynamic: true,
});
