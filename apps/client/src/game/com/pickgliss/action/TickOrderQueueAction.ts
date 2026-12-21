// Gerado de `com/pickgliss/action/TickOrderQueueAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre } from "@ddt/flash/as3";
import { OrderQueueAction } from "./OrderQueueAction";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { IAction } from "./IAction";

export class TickOrderQueueAction extends OrderQueueAction {
  declare _interval: number;
  declare _tickTimer: Timer;
  declare _delay: number;
  declare _delayTimer: Timer;

  constructor(param1: any[], param2: number = 100, param3: number = 0, param4: number = 0) {
    param2 >>>= 0; param3 >>>= 0; param4 >>>= 0;
    var $pre__interval: number = 0;
    $pre__interval = param2;
    var $pre__delay: number = 0;
    $pre__delay = param3;
    super(...$pre(new.target, { "_interval": $pre__interval, "_delay": $pre__delay }, [param1, param4]) as [any, any]);
  }

  act(): void {
    if (this._delay > 0) {
      this._delayTimer = new Timer(this._delay, 1);
      this._delayTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "onDelayTimerComplete"));
      this._delayTimer.start();
    }
    else {
      super.act();
    }
  }

  onDelayTimerComplete(param1: TimerEvent): void {
    this.removeDelayTimer();
    super.act();
  }

  removeDelayTimer(): void {
    if (this._delayTimer) {
      this._delayTimer.stop();
      this._delayTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "onDelayTimerComplete"));
      this._delayTimer = null;
    }
  }

  actOne(): void {
    var _loc1_: IAction = $as(this._actList[this._count], IAction);
    this.startTickTimer();
    _loc1_.act();
  }

  startTickTimer(): void {
    this._tickTimer = new Timer(this._interval, 1);
    this._tickTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "onTickTimerComplete"));
    this._tickTimer.start();
  }

  onTickTimerComplete(param1: TimerEvent): void {
    this.removeTickTimer();
    this.actNext();
  }

  removeTickTimer(): void {
    if (this._tickTimer) {
      this._tickTimer.stop();
      this._tickTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "onTickTimerComplete"));
      this._tickTimer = null;
    }
  }

  onLimitTimerComplete(param1: TimerEvent): void {
    this.removeTickTimer();
    super.onLimitTimerComplete(param1);
  }

  cancel(): void {
    this.removeTickTimer();
    super.cancel();
  }

}
$class(TickOrderQueueAction, "com.pickgliss.action.TickOrderQueueAction", {
  fields(this: TickOrderQueueAction) {
    this._interval ??= 0;
    this._tickTimer ??= null;
    this._delay ??= 0;
    this._delayTimer ??= null;
  },
});
