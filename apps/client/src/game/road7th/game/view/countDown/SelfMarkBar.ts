// Gerado de `road7th/game/view/countDown/SelfMarkBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { BlurFilter } from "@ddt/flash/filters/BlurFilter";
import { SkipButton } from "./SkipButton";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { SelfMarkManager } from "./SelfMarkManager";
import { GameManager } from "../../../manager/GameManager";
import { ClassUtils } from "../../../utils/ClassUtils";
import { TweenLite } from "../../../../com/greensock/TweenLite";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";

export class SelfMarkBar extends Sprite {
  declare _numsUrl: string[];
  declare _numView: Sprite;
  declare _time: Timer;
  declare _numID: number;
  declare _animateFilter: BlurFilter;
  declare _skipBt: SkipButton;
  declare _bmp1: Bitmap;
  declare _bmp2: Bitmap;

  constructor() {
    super();
    $init(this);
    this._init();
    this._addEvent();
  }

  _init(): void {
    this._numsUrl = [];
    this._numsUrl[0] = "asset.game.mark.Red0";
    this._numsUrl[1] = "asset.game.mark.Red1";
    this._numsUrl[2] = "asset.game.mark.Red2";
    this._numsUrl[3] = "asset.game.mark.Red3";
    this._numsUrl[4] = "asset.game.mark.Red4";
    this._numsUrl[5] = "asset.game.mark.Blue5";
    this._numsUrl[6] = "asset.game.mark.Blue6";
    this._numsUrl[7] = "asset.game.mark.Blue7";
    this._numsUrl[8] = "asset.game.mark.Blue8";
    this._numsUrl[9] = "asset.game.mark.Blue9";
    this._numsUrl[10] = "asset.game.mark.Blue1,asset.game.mark.Blue0";
    this._numsUrl[11] = "asset.game.mark.Blue1,asset.game.mark.Blue1";
    this._numsUrl[12] = "asset.game.mark.Blue1,asset.game.mark.Blue2";
    this._numsUrl[13] = "asset.game.mark.Blue1,asset.game.mark.Blue3";
    this._numsUrl[14] = "asset.game.mark.Blue1,asset.game.mark.Blue4";
    this._numsUrl[15] = "asset.game.mark.Blue1,asset.game.mark.Blue5";
    this._numView = new Sprite();
    this._animateFilter = new BlurFilter();
    this.addChild(this._numView);
    this._skipBt = new SkipButton();
    this._skipBt.x = -this._skipBt.width / 2;
    this._skipBt.y = 35;
    this.addChild(this._skipBt);
  }

  _addEvent(): void {
    this._skipBt.addEventListener(MouseEvent.CLICK, $m(this, "_clickSkipBt"));
  }

  _removeEvent(): void {
    this._skipBt.removeEventListener(MouseEvent.CLICK, $m(this, "_clickSkipBt"));
  }

  _clickSkipBt(e: MouseEvent): void {
    SoundManager.instance.play("008");
    SelfMarkManager.instance.dispose();
    GameManager.Instance.nextTurn();
  }

  _addNumToView(num: number): void {
    num |= 0;
    var oldx: number = NaN;
    var oldy: number = NaN;
    oldx = NaN;
    oldy = NaN;
    this._numViewDispose();
    var arr: any[] = this._numsUrl[num].split(/,/g);
    if (arr.length == 1) {
      this._bmp1 = new Bitmap(ClassUtils.CreatInstance(arr[0]));
      this._numView.addChild(this._bmp1);
    }
    else if (arr.length == 2) {
      this._bmp1 = new Bitmap(ClassUtils.CreatInstance(arr[0]));
      this._bmp2 = new Bitmap(ClassUtils.CreatInstance(arr[1]));
      this._numView.addChild(this._bmp1);
      this._numView.addChild(this._bmp2);
      this._bmp2.x = this._bmp1.width;
    }
    this._numView.x = -this._numView.width / 2;
    this._numView.y = -this._numView.height / 2;
    if (num <= 4) {
      oldx = this._numView.x;
      oldy = this._numView.y;
      this._numView.scaleY = 2;
      this._numView.scaleX = 2;
      this._numView.x = -this._numView.width / 2;
      this._numView.y = -this._numView.height / 2;
      TweenLite.to(this._numView, 0.2, { "x": oldx, "y": oldy, "scaleX": 1, "scaleY": 1 });
      SoundManager.instance.stop("067");
      SoundManager.instance.play("067");
    }
    else {
      SoundManager.instance.play("014");
    }
  }

  showNum(): void {
    this._numID = 15;
    this._addNumToView(this._numID);
    this._animateFilter.blurX = 40;
    this._numView.filters = [this._animateFilter];
    TweenLite.to(this._animateFilter, 0.3, { "blurX": 0, "onUpdate": $m(this, "tweenRender"), "onComplete": $m(this, "tweenComplete") });
    this._time = new Timer(1000, 0);
    this._time.addEventListener(TimerEvent.TIMER, $m(this, "_mark"));
    this._time.start();
  }

  pause(): void {
    this._time.stop();
  }

  tweenRender(): void {
    if (!this._numView) {
      return;
    }
    this._numView.filters = [this._animateFilter];
  }

  tweenComplete(): void {
    if (!this._numView) {
      return;
    }
    this._numView.filters = null;
  }

  _mark(e: TimerEvent): void {
    if (this._numID < 0) {
      SelfMarkManager.instance.dispose();
      GameManager.Instance.nextTurn();
      return;
    }
    this._addNumToView(this._numID);
    this._numID -= 1;
  }

  dispose(): void {
    this._removeEvent();
    this._time.stop();
    this._time.removeEventListener(TimerEvent.TIMER, $m(this, "_mark"));
    this._time = null;
    this._numViewDispose();
    if (Boolean(this._numView.parent)) {
      this._numView.parent.removeChild(this._numView);
    }
    this._numView = null;
    if (Boolean(this._skipBt)) {
      this._skipBt.dispose();
    }
    this._skipBt = null;
    this._animateFilter = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

  _numViewDispose(): void {
    if (Boolean(this._bmp1) && Boolean(this._bmp1.bitmapData)) {
      this._bmp1.bitmapData.dispose();
    }
    if (Boolean(this._bmp2) && Boolean(this._bmp2.bitmapData)) {
      this._bmp2.bitmapData.dispose();
    }
    var num: number = this._numView.numChildren;
    for (var i: number = 0; i < num; i++) {
      this._numView.removeChild(this._numView.getChildAt(0));
    }
  }

}
$class(SelfMarkBar, "road7th.game.view.countDown.SelfMarkBar", {
  fields(this: SelfMarkBar) {
    this._numsUrl ??= null;
    this._numView ??= null;
    this._time ??= null;
    this._numID ??= 0;
    this._animateFilter ??= null;
    this._skipBt ??= null;
    this._bmp1 ??= null;
    this._bmp2 ??= null;
  },
});
