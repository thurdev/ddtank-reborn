// Gerado de `calendar/view/ActivityDetailButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import { TweenMax } from "../../com/greensock/TweenMax";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";

export class ActivityDetailButton extends BaseButton {
  declare _state: number;
  declare _tweenMax: TweenMax;

  constructor() {
    super();
  }

  set state(param1: number) {
    param1 |= 0;
    if (this._state == param1) {
      return;
    }
    this._state = param1;
    if (this.backgound) {
      DisplayUtils.setFrame(this.backgound, param1);
      TweenMax.killChildTweensOf(this);
      this.backgound.filters = null;
      if (this._state == 1) {
        this.backgound.x = 0;
        this._tweenMax = TweenMax.to(this.backgound, 0.3, { "x": 6, "repeat": -1, "yoyo": true });
      }
      else {
        this.backgound.x = 6;
        this._tweenMax = TweenMax.to(this.backgound, 0.3, { "x": 0, "repeat": -1, "yoyo": true });
      }
    }
  }

  dispose(): void {
    TweenMax.killChildTweensOf(this);
    this._tweenMax = null;
    super.dispose();
  }

  get state(): number {
    return this._state;
  }

  setFrame(param1: number): void {
    param1 |= 0;
  }

}
$class(ActivityDetailButton, "calendar.view.ActivityDetailButton", {
  fields(this: ActivityDetailButton) {
    this._state = 0;
    this._tweenMax ??= null;
  },
  describe: "a:state:int:readwrite",
});
