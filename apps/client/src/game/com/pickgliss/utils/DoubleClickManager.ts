// Gerado de `com/pickgliss/utils/DoubleClickManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Timer } from "@ddt/flash/utils/Timer";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { InteractiveEvent } from "../events/InteractiveEvent";

export class DoubleClickManager {
  declare DoubleClickSpeed: number;
  declare _timer: Timer;
  declare _currentTarget: InteractiveObject;
  declare _ctrlKey: boolean;

  static _instance: DoubleClickManager = null;

  constructor() {
    $init(this);
    this.init();
  }

  static get Instance(): DoubleClickManager {
    if (!DoubleClickManager._instance) {
      DoubleClickManager._instance = new DoubleClickManager();
    }
    return DoubleClickManager._instance;
  }

  enableDoubleClick(param1: InteractiveObject): void {
    param1.addEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseDownHandler"));
  }

  disableDoubleClick(param1: InteractiveObject): void {
    param1.removeEventListener(MouseEvent.MOUSE_DOWN, $m(this, "__mouseDownHandler"));
  }

  init(): void {
    this._timer = new Timer(this.DoubleClickSpeed, 1);
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerCompleteHandler"));
  }

  getEvent(param1: string): InteractiveEvent {
    var _loc2_: InteractiveEvent = new InteractiveEvent(param1);
    _loc2_.ctrlKey = this._ctrlKey;
    return _loc2_;
  }

  __timerCompleteHandler(param1: TimerEvent): void {
    this._currentTarget.dispatchEvent(this.getEvent(InteractiveEvent.CLICK));
  }

  __mouseDownHandler(param1: MouseEvent): void {
    this._ctrlKey = param1.ctrlKey;
    if (this._timer.running) {
      this._timer.stop();
      if (this._currentTarget != param1.currentTarget) {
        return;
      }
      param1.stopImmediatePropagation();
      this._currentTarget.dispatchEvent(this.getEvent(InteractiveEvent.DOUBLE_CLICK));
    }
    else {
      this._timer.reset();
      this._timer.start();
      this._currentTarget = $as(param1.currentTarget, InteractiveObject);
    }
  }

  clearTarget(): void {
    if (this._timer) {
      this._timer.stop();
    }
    this._currentTarget = null;
  }

}
$class(DoubleClickManager, "com.pickgliss.utils.DoubleClickManager", {
  fields(this: DoubleClickManager) {
    this.DoubleClickSpeed = 350;
    this._timer ??= null;
    this._currentTarget ??= null;
    this._ctrlKey ??= false;
  },
});
