// Gerado de `store/forge/wishBead/WishTips.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { TweenMax } from "../../../com/greensock/TweenMax";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class WishTips extends Sprite {
  declare _timer: Timer;
  declare _successBit: Bitmap;
  declare _failBit: Bitmap;
  declare _moveSprite: Sprite;
  declare isDisplayerTip: boolean;

  static readonly BEGIN_Y: number = 130;

  constructor() {
    super();
    $init(this);
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this.init();
  }

  init(): void {
    this._successBit = ComponentFactory.Instance.creatBitmap("store.StoreIISuccessBitAsset");
    this._failBit = ComponentFactory.Instance.creatBitmap("store.StoreIIFailBitAsset");
    this._moveSprite = new Sprite();
    this.addChild(this._moveSprite);
    this._timer = new Timer(7500, 1);
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
  }

  createTween(param1: Function = null, param2: any[] = null): void {
    MessageTipManager.getInstance().kill();
    TweenMax.killTweensOf(this._moveSprite);
    TweenMax.from(this._moveSprite, 0.4, { "y": WishTips.BEGIN_Y, "alpha": 0 });
    TweenMax.to(this._moveSprite, 0.4, { "delay": 1.4, "y": WishTips.BEGIN_Y * -1, "alpha": 0, "onComplete": (param1 == null ? $m(this, "removeTips") : param1), "onCompleteParams": param2 });
  }

  showSuccess(param1: Function): void {
    this.removeTips();
    if (this.isDisplayerTip) {
      if (!this._moveSprite) {
        this._moveSprite = new Sprite();
        this.addChild(this._moveSprite);
      }
      this._moveSprite.addChild(this._successBit);
      this.createTween(param1);
    }
    SoundManager.instance.pauseMusic();
    SoundManager.instance.play("063", false, false);
    this._timer.start();
    ChatManager.Instance.sysChatYellow(LanguageMgr.GetTranslation("wishBead.result"));
  }

  strengthTweenComplete(param1: string): void {
    if (param1) {
      MessageTipManager.getInstance().show(param1);
    }
    this.removeTips();
  }

  showFail(param1: Function): void {
    this.removeTips();
    if (this.isDisplayerTip) {
      if (!this._moveSprite) {
        this._moveSprite = new Sprite();
        this.addChild(this._moveSprite);
      }
      this._moveSprite.addChild(this._failBit);
      this.createTween(param1);
    }
    SoundManager.instance.pauseMusic();
    SoundManager.instance.play("064", false, false);
    this._timer.start();
  }

  __timerComplete(param1: TimerEvent): void {
    this._timer.reset();
    SoundManager.instance.resumeMusic();
    SoundManager.instance.stop("063");
    SoundManager.instance.stop("064");
  }

  removeTips(): void {
    if (this._moveSprite && this._moveSprite.parent) {
      while (this._moveSprite.numChildren) {
        this._moveSprite.removeChildAt(0);
      }
      TweenMax.killTweensOf(this._moveSprite);
      this._moveSprite.parent.removeChild(this._moveSprite);
      this._moveSprite = null;
    }
  }

  dispose(): void {
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__timerComplete"));
    this._timer.stop();
    this._timer = null;
    TweenMax.killTweensOf(this._moveSprite);
    SoundManager.instance.resumeMusic();
    SoundManager.instance.stop("063");
    SoundManager.instance.stop("064");
    this.removeTips();
    if (this._successBit) {
      ObjectUtils.disposeObject(this._successBit);
    }
    this._successBit = null;
    if (this._failBit) {
      ObjectUtils.disposeObject(this._failBit);
    }
    this._failBit = null;
    if (this._moveSprite) {
      ObjectUtils.disposeObject(this._moveSprite);
    }
    this._moveSprite = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WishTips, "store.forge.wishBead.WishTips", {
  implements: [Disposeable],
  fields(this: WishTips) {
    this._timer ??= null;
    this._successBit ??= null;
    this._failBit ??= null;
    this._moveSprite ??= null;
    this.isDisplayerTip = true;
  },
  describe: "v:isDisplayerTip:Boolean",
});
