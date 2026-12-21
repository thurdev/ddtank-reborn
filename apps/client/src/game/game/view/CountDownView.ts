// Gerado de `game/view/CountDownView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { GameManager } from "../GameManager";
import { Event } from "@ddt/flash/events/Event";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class CountDownView extends Sprite {
  declare _countDown: ScaleFrameImage;
  declare _timer: Timer;
  declare _totalTime: number;
  declare _isPlayerSound: boolean;
  declare _alreadyTime: number;

  constructor(param1: number, param2: boolean = true) {
    param1 |= 0;
    super();
    $init(this);
    this._isPlayerSound = param2;
    this._totalTime = param1;
    this.initView();
  }

  get alreadyTime(): number {
    return this._alreadyTime;
  }

  initView(): void {
    this._countDown = ComponentFactory.Instance.creatComponentByStylename("asset.game.countDownAsset");
    this.addChild(this._countDown);
  }

  reset(): void {
    this._countDown.setFrame(this._totalTime);
  }

  startCountDown(param1: number): void {
    param1 |= 0;
    this.stopCountDown();
    this._totalTime = param1;
    this._countDown.setFrame(this._totalTime);
    this._countDown.visible = true;
    this._timer = new Timer(1000, this._totalTime);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__timer"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this._timer.start();
    this._alreadyTime = this._totalTime;
  }

  pause(): void {
    this._timer.reset();
  }

  stopCountDown(): void {
    if (this._timer) {
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timer"));
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
      if (this._timer.running) {
        SoundManager.instance.stop("067");
      }
      this._timer.reset();
      this._timer = null;
    }
  }

  __timer(param1: TimerEvent): void {
    this._alreadyTime = this._totalTime - this._timer.currentCount;
    this._countDown.setFrame(this._alreadyTime);
    GameManager.Instance.Current.selfGamePlayer.shootTime = this._timer.currentCount;
    if (this._alreadyTime <= 10) {
      GameManager.Instance.Current.selfGamePlayer.showMark(this._alreadyTime);
    }
    if (this._alreadyTime <= 4) {
      if (this._isPlayerSound) {
        SoundManager.instance.stop("067");
        SoundManager.instance.play("067");
      }
    }
    else if (this._isPlayerSound) {
      SoundManager.instance.play("014");
    }
  }

  __timerComplete(param1: TimerEvent): void {
    this._alreadyTime = 0;
    this.stopCountDown();
    this._countDown.visible = false;
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  dispose(): void {
    this.stopCountDown();
    this._alreadyTime = this._totalTime;
    if (this._timer) {
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__timer"));
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    }
    this._timer = null;
    this._countDown.dispose();
    this._countDown = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CountDownView, "game.view.CountDownView", {
  fields(this: CountDownView) {
    this._countDown ??= null;
    this._timer ??= null;
    this._totalTime ??= 0;
    this._isPlayerSound ??= false;
    this._alreadyTime ??= 0;
  },
  describe: "a:alreadyTime:int:readonly",
});
