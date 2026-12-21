// Gerado de `road7th/utils/AutoDisappear.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Event } from "@ddt/flash/events/Event";
import { getTimer } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class AutoDisappear extends Sprite {
  declare _life: number;
  declare _age: number;
  declare _last: number;

  constructor(param1: DisplayObject, param2: number = -1) {
    param2 = +param2;
    super();
    $init(this);
    this._life = param2 * 1000;
    this._age = 0;
    this.addChild(param1);
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
  }

  __addToStage(param1: Event): void {
    this._last = getTimer();
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  __enterFrame(param1: Event): void {
    if (this.parent) {
      this._age += getTimer() - this._last;
      this._last = getTimer();
      if (this._age > this._life) {
        this.parent.removeChild(this);
        this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
        this.dispatchEvent(new Event(Event.COMPLETE));
      }
    }
  }

  dispose(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AutoDisappear, "road7th.utils.AutoDisappear", {
  implements: [Disposeable],
  fields(this: AutoDisappear) {
    this._life ??= NaN;
    this._age ??= NaN;
    this._last ??= NaN;
  },
});
