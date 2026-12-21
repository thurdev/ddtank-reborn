// Gerado de `com/pickgliss/action/BaseAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, $m } from "@ddt/flash/as3";
import { IAction } from "./IAction";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";

export class BaseAction {
  declare _completeFun: Function;
  declare _acting: boolean;
  declare _limitTimer: Timer;
  declare _timeOut: number;

  constructor(param1: number = 0) {
    param1 >>>= 0;
    $init(this);
  }

  act(): void {
    if (this._timeOut > 0) {
      this.startLimitTimer();
    }
  }

  setCompleteFun(param1: Function): void {
    this._completeFun = param1;
  }

  startLimitTimer(): void {
    this.removeLimitTimer();
    this._limitTimer = new Timer(this._timeOut, 1);
    this._limitTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "onLimitTimerComplete"));
    this._limitTimer.start();
  }

  onLimitTimerComplete(param1: TimerEvent): void {
    this.removeLimitTimer();
    if (this._acting) {
      this.cancel();
      this.execComplete();
    }
  }

  removeLimitTimer(): void {
    if (this._limitTimer) {
      this._limitTimer.stop();
      this._limitTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "onLimitTimerComplete"));
      this._limitTimer = null;
    }
  }

  get acting(): boolean {
    return this._acting;
  }

  cancel(): void {
    this.removeLimitTimer();
    this._acting = false;
  }

  execComplete(): void {
    this.removeLimitTimer();
    if ($is(this._completeFun, "Function")) {
      this._completeFun(this);
    }
  }

}
$class(BaseAction, "com.pickgliss.action.BaseAction", {
  implements: [IAction],
  fields(this: BaseAction) {
    this._completeFun ??= null;
    this._acting ??= false;
    this._limitTimer ??= null;
    this._timeOut ??= 0;
  },
  describe: "a:acting:Boolean:readonly",
});
