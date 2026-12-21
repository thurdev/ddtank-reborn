// Gerado de `ddt/view/ShineSelectButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { SelectedButton } from "../../com/pickgliss/ui/controls/SelectedButton";
import { Timer } from "@ddt/flash/utils/Timer";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShineSelectButton extends SelectedButton {
  declare _shineBg: DisplayObject;
  declare _timer: Timer;
  declare _delay: number;

  constructor() {
    super();
  }

  set delay(param1: number) {
    param1 |= 0;
    this._delay = param1;
  }

  set shineBg(param1: DisplayObject) {
    ObjectUtils.disposeObject(this._shineBg);
    this._shineBg = param1;
    this.addChild(this._shineBg);
    this._shineBg.visible = false;
  }

  shine(): void {
    this._timer.reset();
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
    this._timer.start();
  }

  stopShine(): void {
    if (this._timer && this._timer.running) {
      this._timer.reset();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
      this._timer.stop();
      this._shineBg.visible = false;
    }
  }

  dispose(): void {
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
      this._timer = null;
    }
    if (this._shineBg) {
      ObjectUtils.disposeObject(this._shineBg);
      this._shineBg = null;
    }
    super.dispose();
  }

  __onTimer(param1: TimerEvent): void {
    this._shineBg.visible = this._timer.currentCount % 2 == 1;
  }

}
$class(ShineSelectButton, "ddt.view.ShineSelectButton", {
  fields(this: ShineSelectButton) {
    this._shineBg ??= null;
    this._timer ??= null;
    this._delay = 200;
    this._timer = new Timer(this._delay);
  },
  describe: "a:delay:int:writeonly;a:shineBg:flash.display::DisplayObject:writeonly",
});
