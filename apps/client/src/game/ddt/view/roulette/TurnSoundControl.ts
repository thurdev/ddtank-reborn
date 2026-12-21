// Gerado de `ddt/view/roulette/TurnSoundControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { SoundManager } from "../../manager/SoundManager";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class TurnSoundControl extends EventDispatcher {
  declare _timer: Timer;
  declare _isPlaySound: boolean;
  declare _oneArray: any[];
  declare _threeArray: any[];
  declare _number: number;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._timer = new Timer(6000);
    this._timer.stop();
  }

  initEvent(): void {
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "_timerOne"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerComplete"));
  }

  _timerOne(param1: TimerEvent): void {
    SoundManager.instance.stop("124");
    SoundManager.instance.play("124");
  }

  _timerComplete(param1: TimerEvent): void {
  }

  playSound(): void {
    if (!this._isPlaySound) {
      this._isPlaySound = true;
      this._timer.delay = 6000;
      this._timer.reset();
      this._timer.start();
      SoundManager.instance.play("124");
    }
  }

  playOneStep(): void {
    var _loc1_: string = this._oneArray[this._number];
    SoundManager.instance.play(_loc1_);
    this._number = this._number >= 4 ? int(int(0)) : int(int(this._number + 1));
  }

  playThreeStep(param1: number): void {
    param1 |= 0;
    var _loc2_: string = this._threeArray[param1];
    SoundManager.instance.play(_loc2_);
  }

  stop(): void {
    this._isPlaySound = false;
    this._timer.stop();
    SoundManager.instance.stop("124");
  }

  dispose(): void {
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "_timerOne"));
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerComplete"));
      this._timer = null;
    }
    this._oneArray = null;
    this._threeArray = null;
  }

}
$class(TurnSoundControl, "ddt.view.roulette.TurnSoundControl", {
  fields(this: TurnSoundControl) {
    this._timer ??= null;
    this._isPlaySound = false;
    this._oneArray ??= null;
    this._threeArray ??= null;
    this._number = 0;
    this._oneArray = ["127", "128", "129", "130", "131"];
    this._threeArray = ["130", "131", "133", "132", "135", "134", "129", "128", "127", "132", "135", "134", "129", "128", "127"];
  },
});
