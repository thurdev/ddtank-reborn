// Gerado de `game/view/card/CardCountDown.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class CardCountDown extends Sprite {
  declare _bitmapDatas: BitmapData[];
  declare _timer: Timer;
  declare _totalSeconds: number;
  declare _digit: Bitmap;
  declare _tenDigit: Bitmap;
  declare _isPlaySound: boolean;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  tick(param1: number, param2: boolean = true): void {
    param1 >>>= 0;
    this._totalSeconds = param1;
    this._isPlaySound = param2;
    this._timer.repeatCount = this._totalSeconds;
    this.__updateView();
    this._timer.start();
  }

  init(): void {
    this._digit = new Bitmap();
    this._tenDigit = new Bitmap();
    this._bitmapDatas = [];
    this._timer = new Timer(1000);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__updateView"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onTimerComplete"));
    var _loc1_: number = 0;
    while (_loc1_ < 10) {
      this._bitmapDatas.push(ComponentFactory.Instance.creatBitmapData("asset.takeoutCard.CountDownNum_" + String(_loc1_)));
      _loc1_++;
    }
  }

  __updateView(param1: TimerEvent = null): void {
    var _loc2_: number = this._timer.repeatCount - this._timer.currentCount;
    if (_loc2_ <= 4) {
      if (this._isPlaySound) {
        SoundManager.instance.stop("067");
        SoundManager.instance.play("067");
      }
    }
    else if (this._isPlaySound) {
      SoundManager.instance.play("014");
    }
    this._tenDigit.bitmapData = this._bitmapDatas[int(_loc2_ / 10)];
    this._digit.bitmapData = this._bitmapDatas[_loc2_ % 10];
    this._digit.x = this._tenDigit.width - 14;
    this.addChild(this._digit);
    this.addChild(this._tenDigit);
  }

  __onTimerComplete(param1: TimerEvent): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  dispose(): void {
    var _loc1_: BitmapData = null;
    this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__updateView"));
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onTimerComplete"));
    this._timer.stop();
    this._timer = null;
    for (_loc1_ of $each(this._bitmapDatas)) {
      _loc1_.dispose();
      _loc1_ = null;
    }
    if (this._digit && this._digit.parent) {
      this._digit.parent.removeChild(this._digit);
    }
    if (this._tenDigit && this._tenDigit.parent) {
      this._tenDigit.parent.removeChild(this._tenDigit);
    }
    this._digit = null;
    this._tenDigit = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CardCountDown, "game.view.card.CardCountDown", {
  implements: [Disposeable],
  fields(this: CardCountDown) {
    this._bitmapDatas ??= null;
    this._timer ??= null;
    this._totalSeconds ??= 0;
    this._digit ??= null;
    this._tenDigit ??= null;
    this._isPlaySound ??= false;
  },
});
