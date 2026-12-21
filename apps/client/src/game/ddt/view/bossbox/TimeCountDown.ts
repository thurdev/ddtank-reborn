// Gerado de `ddt/view/bossbox/TimeCountDown.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";

export class TimeCountDown extends EventDispatcher {
  declare _time: Timer;
  declare _count: number;
  declare _stepSecond: number;

  static readonly COUNTDOWN_COMPLETE: string = "TIME_countdown_complete";
  static readonly COUNTDOWN_ONE: string = "countdown_one";

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._stepSecond = param1;
    this._time = new Timer(this._stepSecond);
    this._time.stop();
  }

  setTimeOnMinute(param1: number): void {
    param1 |= 0;
    this._count = int(param1 * 60 * 1000 / this._stepSecond);
    this._time.repeatCount = this._count;
    this._time.reset();
    this._time.start();
    this._time.addEventListener(TimerEvent.TIMER, $m(this, "_timer"));
    this._time.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerComplete"));
  }

  _timer(param1: TimerEvent): void {
    this.dispatchEvent(new Event(TimeCountDown.COUNTDOWN_ONE));
  }

  _timerComplete(param1: TimerEvent): void {
    this.dispatchEvent(new Event(TimeCountDown.COUNTDOWN_COMPLETE));
  }

  dispose(): void {
    if (this._time) {
      this._time.stop();
      this._time.removeEventListener(TimerEvent.TIMER, $m(this, "_timer"));
      this._time.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerComplete"));
    }
    this._time = null;
  }

}
$class(TimeCountDown, "ddt.view.bossbox.TimeCountDown", {
  fields(this: TimeCountDown) {
    this._time ??= null;
    this._count ??= 0;
    this._stepSecond ??= 0;
  },
});
