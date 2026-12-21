// Gerado de `luckStar/view/LuckStarCoinsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";

export class LuckStarCoinsView extends Sprite {
  declare _num: ScaleFrameImage[];
  declare len: number;
  declare coinsNum: number;
  declare notFirst: boolean;
  declare time: Timer;
  declare oldCoins: number;

  static readonly MAX_NUM_WIDTH: number = 8;
  static readonly BUFFER_TIME: number = 50;
  static readonly WIDTH: number = 25;

  constructor() {
    super();
    $init(this);
    this._num = [];
    this.time = new Timer(LuckStarCoinsView.BUFFER_TIME);
    this.time.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onComplete"));
    this.time.addEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
    this.time.stop();
    this.setupCount();
  }

  set count(param1: number) {
    param1 |= 0;
    if (this.coinsNum == param1) {
      return;
    }
    if (this.coinsNum != this.oldCoins && this.notFirst) {
      this.initCoinsStyle();
    }
    this.coinsNum = param1;
    this.updateCount();
  }

  setupCount(): void {
    var _loc2_: number = 0;
    while (this.len > this._num.length) {
      this._num.unshift(this.createCoinsNum(10));
    }
    while (this.len < this._num.length) {
      ObjectUtils.disposeObject(this._num.shift());
    }
    var _loc1_: number = LuckStarCoinsView.MAX_NUM_WIDTH - this.len;
    _loc2_ = int(_loc1_ / 2 * LuckStarCoinsView.WIDTH);
    var _loc3_: number = 0;
    while (_loc3_ < this.len) {
      this._num[_loc3_].x = _loc2_;
      _loc2_ += LuckStarCoinsView.WIDTH;
      _loc3_++;
    }
  }

  updateCount(): void {
    var _loc1_: number = this.coinsNum.toString().length;
    if (_loc1_ != this.len) {
      this.len = _loc1_;
      this.setupCount();
    }
    if (this.coinsNum - this.oldCoins <= 0) {
      this.initCoinsStyle();
    }
    else if (!this.notFirst) {
      this.notFirst = true;
      this.initCoinsStyle();
    }
    else {
      this.play();
    }
  }

  __onTimer(param1: TimerEvent): void {
    ++this.oldCoins;
    if (this.oldCoins > this.coinsNum) {
      this.oldCoins = this.coinsNum;
    }
    var _loc2_: any[] = this.oldCoins.toString().split("");
    if (this.len > _loc2_.length) {
      _loc2_.unshift("0");
    }
    this.updateCoinsView(_loc2_);
  }

  __onComplete(param1: TimerEvent): void {
    this.time.stop();
    this.oldCoins = this.coinsNum;
  }

  initCoinsStyle(): void {
    var _loc1_: any[] = this.coinsNum.toString().split("");
    this.updateCoinsView(_loc1_);
    this.oldCoins = this.coinsNum;
  }

  updateCoinsView(param1: any[]): void {
    var _loc2_: number = 0;
    while (_loc2_ < this.len) {
      if (param1[_loc2_] == 0) {
        param1[_loc2_] = 10;
      }
      this._num[_loc2_].setFrame(param1[_loc2_]);
      _loc2_++;
    }
  }

  play(): void {
    this.time.stop();
    this.time.reset();
    this.time.repeatCount = this.coinsNum - this.oldCoins;
    this.time.start();
  }

  createCoinsNum(param1: number = 0): ScaleFrameImage {
    param1 |= 0;
    var _loc2_: ScaleFrameImage = ComponentFactory.Instance.creatComponentByStylename("luckyStar.view.CoinsNum");
    _loc2_.setFrame(param1);
    this.addChild(_loc2_);
    return _loc2_;
  }

  dispose(): void {
    this.time.stop();
    this.time.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onComplete"));
    this.time.removeEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
    this.time = null;
    while (this._num.length) {
      ObjectUtils.disposeObject(this._num.shift());
    }
    this._num = null;
  }

}
$class(LuckStarCoinsView, "luckStar.view.LuckStarCoinsView", {
  implements: [Disposeable],
  fields(this: LuckStarCoinsView) {
    this._num ??= null;
    this.len = 4;
    this.coinsNum ??= 0;
    this.notFirst = false;
    this.time ??= null;
    this.oldCoins ??= 0;
  },
  describe: "a:count:int:writeonly",
});
