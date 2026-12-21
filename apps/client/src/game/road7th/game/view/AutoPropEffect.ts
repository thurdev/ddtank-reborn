// Gerado de `road7th/game/view/AutoPropEffect.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Event } from "@ddt/flash/events/Event";
import { getTimer } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class AutoPropEffect extends Sprite {
  declare _age: number;
  declare _last: number;

  constructor(movie: DisplayObject) {
    super();
    $init(this);
    movie.x = -20;
    this.addChild(movie);
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStage"));
  }

  __addToStage(event: Event): void {
    this._age = 0;
    this._last = uint(getTimer());
    this.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  __enterFrame(event: Event): void {
    if (Boolean(this.parent)) {
      this._age += 0.2;
      this._last = uint(getTimer());
      if (this._age <= 1) {
        this.alpha = this._age;
      }
      else if (this._age < 4) {
        this.alpha = 1;
      }
      else if (this._age < 5) {
        if (5 - this._age > 0.2) {
          this.alpha = 5 - this._age;
        }
      }
      else if (this._age < 6) {
        this.alpha = 1;
      }
      else if (this._age > 8) {
        this.alpha = 5 - this._age;
        if (this.alpha < 0.2) {
          ObjectUtils.disposeAllChildren(this);
          this.parent.removeChild(this);
          this.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
          this.dispatchEvent(new Event(Event.COMPLETE));
        }
      }
    }
  }

}
$class(AutoPropEffect, "road7th.game.view.AutoPropEffect", {
  fields(this: AutoPropEffect) {
    this._age ??= NaN;
    this._last ??= 0;
  },
});
