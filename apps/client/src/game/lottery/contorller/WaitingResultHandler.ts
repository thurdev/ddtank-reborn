// Gerado de `lottery/contorller/WaitingResultHandler.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";

export class WaitingResultHandler extends EventDispatcher {
  declare _onCompleteCall: Function;
  declare _waitTimer: Timer;
  declare _isTimeComptele: boolean;
  declare _isResultComptele: boolean;
  declare _result: any;

  constructor(param1: number, param2: Function) {
    param1 = +param1;
    super();
    $init(this);
    this._onCompleteCall = param2;
    this._isTimeComptele = false;
    this._isResultComptele = false;
    this._waitTimer = new Timer(param1, 1);
    this._waitTimer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
  }

  get isComptele(): boolean {
    return this._isResultComptele && this._isTimeComptele;
  }

  wait(): void {
    this._waitTimer.reset();
    this._waitTimer.start();
  }

  finish(): void {
    this._waitTimer.stop();
    this._isTimeComptele = true;
    this._isResultComptele = true;
    this.fireComptele();
  }

  get result(): any {
    return this._result;
  }

  setResult(param1: any): void {
    this._result = param1;
    this._isResultComptele = true;
    if (this.isComptele) {
      this.fireComptele();
    }
  }

  __timerComplete(param1: TimerEvent): void {
    this._waitTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this._isTimeComptele = true;
    if (this.isComptele) {
      this.fireComptele();
    }
  }

  dispose(): void {
    this._waitTimer.reset();
    this._waitTimer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this._waitTimer = null;
    this._result = null;
    this._isTimeComptele = false;
    this._isResultComptele = false;
    this._onCompleteCall = null;
  }

  fireComptele(): void {
    if (this._onCompleteCall != null) {
      this._onCompleteCall(this._result);
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

}
$class(WaitingResultHandler, "lottery.contorller.WaitingResultHandler", {
  fields(this: WaitingResultHandler) {
    this._onCompleteCall ??= null;
    this._waitTimer ??= null;
    this._isTimeComptele ??= false;
    this._isResultComptele ??= false;
    this._result ??= null;
  },
  describe: "a:isComptele:Boolean:readonly;a:result:Object:readonly",
});
