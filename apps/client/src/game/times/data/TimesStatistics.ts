// Gerado de `times/data/TimesStatistics.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $vector } from "@ddt/flash/as3";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimesController } from "../TimesController";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";

export class TimesStatistics {
  declare _stayTime: number[];
  declare _timer: Timer;
  declare _controller: TimesController;

  constructor() {
    $init(this);
    this._controller = TimesController.Instance;
    this._stayTime = $vector(5, 0);
    this._timer = new Timer(1000);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timerTick"));
  }

  get stayTime(): number[] {
    return this._stayTime;
  }

  __timerTick(param1: TimerEvent): void {
    this._stayTime[this._controller.currentPointer] += 1;
  }

  startTick(): void {
    if (this._timer && !this._timer.running) {
      this._stayTime = $vector(5, 0);
      this._timer.start();
    }
  }

  stopTick(): void {
    if (this._timer && this._timer.running) {
      this._timer.stop();
    }
  }

  dispose(): void {
    this._controller = null;
    this._stayTime = null;
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timerTick"));
      this._timer = null;
    }
  }

}
$class(TimesStatistics, "times.data.TimesStatistics", {
  fields(this: TimesStatistics) {
    this._stayTime ??= null;
    this._timer ??= null;
    this._controller ??= null;
  },
  describe: "a:stayTime:__AS3__.vec::Vector.<int>:readonly",
});
