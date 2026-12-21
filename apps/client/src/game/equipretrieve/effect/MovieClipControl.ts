// Gerado de `equipretrieve/effect/MovieClipControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Event } from "@ddt/flash/events/Event";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class MovieClipControl extends EventDispatcher {
  declare _movieArr: any[];
  declare _evtSprite: Sprite;
  declare _total: number;
  declare _currentInt: number;
  declare _arrInt: number;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._total = param1;
  }

  addMovies(param1: MovieClip, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    var _loc4_: any = new Object();
    param1.visible = false;
    param1.stop();
    _loc4_.view = param1;
    _loc4_.goInt = param2;
    _loc4_.totalInt = param3 + param2;
    this._movieArr.push(_loc4_);
  }

  startMovie(): void {
    this._currentInt = 0;
    this._arrInt = this._movieArr.length;
    this._evtSprite.addEventListener(Event.ENTER_FRAME, $m(this, "_inFrame"));
  }

  _inFrame(param1: Event): void {
    this._currentInt += 1;
    if (this._currentInt >= this._total) {
      this._allMovieClipOver();
      return;
    }
    var _loc2_: number = 0;
    while (_loc2_ < this._arrInt) {
      if (this._movieArr[_loc2_].goInt == this._currentInt) {
        this._movieArr[_loc2_].view.visible = true;
        this._movieArr[_loc2_].view.play();
      }
      else if (this._movieArr[_loc2_].totalInt == this._currentInt) {
        this._movieArr[_loc2_].view.visible = false;
        this._movieArr[_loc2_].view.stop();
      }
      _loc2_++;
    }
  }

  _allMovieClipOver(): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
    this._evtSprite.removeEventListener(Event.ENTER_FRAME, $m(this, "_inFrame"));
    var _loc1_: number = 0;
    while (_loc1_ < this._arrInt) {
      this._movieArr[_loc1_].view.visible = false;
      this._movieArr[_loc1_].view.stop();
      _loc1_++;
    }
    this._removeAllView();
  }

  _removeAllView(): void {
    this._evtSprite = null;
    this._movieArr = null;
  }

}
$class(MovieClipControl, "equipretrieve.effect.MovieClipControl", {
  fields(this: MovieClipControl) {
    this._movieArr ??= null;
    this._evtSprite ??= null;
    this._total ??= 0;
    this._currentInt ??= 0;
    this._arrInt ??= 0;
    this._movieArr = new Array();
    this._evtSprite = new Sprite();
  },
});
