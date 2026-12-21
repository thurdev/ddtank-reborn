// Gerado de `equipretrieve/effect/AnimationControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Event } from "@ddt/flash/events/Event";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class AnimationControl extends EventDispatcher {
  declare _movieArr: any[];
  declare _movieokNum: number;
  declare _movieokTotal: number;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
  }

  addMovies(param1: EventDispatcher): void {
    this._movieArr.push(param1);
  }

  startMovie(): void {
    this._movieokTotal = this._movieArr.length;
    var _loc1_: number = 0;
    while (_loc1_ < this._movieokTotal) {
      this._movieArr[_loc1_].movieStart();
      this._movieArr[_loc1_].addEventListener(Event.COMPLETE, $m(this, "_movieArrComplete"));
      _loc1_++;
    }
  }

  _movieArrComplete(param1: Event): void {
    param1.currentTarget.removeEventListener(Event.COMPLETE, $m(this, "_movieArrComplete"));
    this._movieokNum += 1;
    if (this._movieokNum == this._movieokTotal) {
      this._movieArr = null;
      this._movieokNum = 0;
      this.dispatchEvent(new Event(Event.COMPLETE));
    }
  }

}
$class(AnimationControl, "equipretrieve.effect.AnimationControl", {
  fields(this: AnimationControl) {
    this._movieArr ??= null;
    this._movieokNum = 0;
    this._movieokTotal = 0;
    this._movieArr = new Array();
  },
});
