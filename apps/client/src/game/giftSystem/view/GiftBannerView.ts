// Gerado de `giftSystem/view/GiftBannerView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AlphaShinerAnimation } from "../../com/pickgliss/effect/AlphaShinerAnimation";
import { EffectColorType } from "../../com/pickgliss/effect/EffectColorType";
import { EffectManager } from "../../com/pickgliss/effect/EffectManager";
import { EffectTypes } from "../../com/pickgliss/effect/EffectTypes";
import { EmailEvent } from "../../email/view/EmailEvent";
import { MailManager } from "../../email/manager/MailManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BagAndInfoManager } from "../../bagAndInfo/BagAndInfoManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { GiftController } from "../GiftController";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { PlayerPortraitView } from "../../ddt/view/PlayerPortraitView";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { LevelProgress } from "../../bagAndInfo/info/LevelProgress";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { IEffect } from "../../com/pickgliss/effect/IEffect";
import type { Event } from "@ddt/flash/events/Event";

export class GiftBannerView extends Sprite {
  declare BG: Scale9CornerImage;
  declare _portrait: PlayerPortraitView;
  declare _name: FilterFrameText;
  declare _level: FilterFrameText;
  declare _levelProgress: LevelProgress;
  declare _totalGiftShow: FilterFrameText;
  declare _totalGiftShowNum: FilterFrameText;
  declare _levelBackground: Bitmap;
  declare _goEmail: BaseButton;
  declare _emailShine: IEffect;
  declare _totalGiftBackground: Bitmap;
  declare _info: PlayerInfo;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this.BG = ComponentFactory.Instance.creatComponentByStylename("GiftBannerView.BG");
    this._portrait = ComponentFactory.Instance.creatCustomObject("gift.GiftBannerPortrait", ["right"]);
    this._name = ComponentFactory.Instance.creatComponentByStylename("GiftBannerView.name");
    this._levelBackground = ComponentFactory.Instance.creatBitmap("asset.giftBannerView.levelBG");
    this._level = ComponentFactory.Instance.creatComponentByStylename("GiftBannerView.level");
    this._levelProgress = ComponentFactory.Instance.creatComponentByStylename("GiftBannerView.levelProgress");
    this._totalGiftBackground = ComponentFactory.Instance.creatBitmap("asset.giftBannerView.presentBG");
    this._totalGiftShow = ComponentFactory.Instance.creatComponentByStylename("GiftBannerView.totalGiftShow");
    this._totalGiftShowNum = ComponentFactory.Instance.creatComponentByStylename("GiftBannerView.totalGiftShowNum");
    this._goEmail = ComponentFactory.Instance.creatComponentByStylename("GiftBannerView.goEmail");
    var _loc1_: any = new Object();
    $dset(_loc1_, AlphaShinerAnimation.BLUR_WIDTH, 6);
    $dset(_loc1_, AlphaShinerAnimation.COLOR, EffectColorType.YELLOW);
    this._emailShine = EffectManager.Instance.creatEffect(EffectTypes.ALPHA_SHINER_ANIMATION, this._goEmail, _loc1_);
    this.addChild(this.BG);
    this.addChild(this._portrait);
    this.addChild(this._name);
    this.addChild(this._levelBackground);
    this.addChild(this._level);
    this.addChild(this._levelProgress);
    this.addChild(this._totalGiftBackground);
    this.addChild(this._totalGiftShow);
    this.addChild(this._totalGiftShowNum);
    this.addChild(this._goEmail);
  }

  __updateEmail(param1: EmailEvent): void {
    if (MailManager.Instance.Model.hasUnReadGiftEmail()) {
      this._emailShine.play();
    }
    else {
      this._emailShine.stop();
    }
  }

  __goToEmail(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    MailManager.Instance.switchVisible();
    BagAndInfoManager.Instance.hideBagAndInfo();
    MailManager.Instance.isOpenFromBag = true;
  }

  set info(param1: PlayerInfo) {
    if (this._info == param1) {
      return;
    }
    if (this._info) {
      this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__upView"));
      PlayerManager.Instance.removeEventListener(PlayerManager.SELF_GIFT_INFO_CHANGE, $m(this, "__upView"));
    }
    this._info = param1;
    this._portrait.info = this._info;
    this._info.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__upView"));
    PlayerManager.Instance.addEventListener(PlayerManager.SELF_GIFT_INFO_CHANGE, $m(this, "__upView"));
    if (GiftController.Instance.canActive) {
      this.__updateEmail(null);
      MailManager.Instance.Model.addEventListener(EmailEvent.INIT_EMAIL, $m(this, "__updateEmail"));
    }
    this.upView();
  }

  __upView(param1: Event): void {
    this.upView();
  }

  upView(): void {
    this._name.text = this._info.NickName;
    this._level.text = LanguageMgr.GetTranslation("ddt.giftSystem.GiftBannerView.giftLvel", this._info.charmLevel);
    var _loc1_: number = int(this._info.charmGP - PlayerInfo.CHARM_LEVEL_ALL_EXP[this._info.charmLevel - 1]);
    this._totalGiftShow.text = LanguageMgr.GetTranslation("ddt.giftSystem.GiftBannerView.giftShow");
    this._totalGiftShowNum.text = this._info.giftSum.toString();
    this._levelProgress.setProgress(_loc1_, PlayerInfo.CHARM_LEVEL_NEED_EXP[this._info.charmLevel]);
    if (this._info.charmLevel == 100) {
      this._levelProgress.setProgress(1, 1);
    }
    if (GiftController.Instance.canActive) {
      this._levelProgress.tipStyle = "ddt.view.tips.OneLineTip";
      this._levelProgress.tipDirctions = "3,7,6";
      this._levelProgress.tipGapV = 4;
      if (_loc1_ >= 0 && this._info.charmLevel < 100) {
        this._levelProgress.tipData = _loc1_ + "/" + PlayerInfo.CHARM_LEVEL_NEED_EXP[this._info.charmLevel];
      }
      else if (this._info.charmLevel == 100) {
        this._levelProgress.tipData = PlayerInfo.CHARM_LEVEL_NEED_EXP[99] + _loc1_ + "/" + PlayerInfo.CHARM_LEVEL_NEED_EXP[99];
      }
    }
    this._levelProgress.labelText = this._info.charmGP.toString();
    if (GiftController.Instance.canActive && !GiftController.Instance.inChurch) {
      this._goEmail.enable = true;
      this._goEmail.addEventListener(MouseEvent.CLICK, $m(this, "__goToEmail"));
    }
    else {
      this._goEmail.enable = false;
    }
  }

  dispose(): void {
    GiftController.Instance.inChurch = false;
    this._goEmail.removeEventListener(MouseEvent.CLICK, $m(this, "__goToEmail"));
    this._info.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__upView"));
    MailManager.Instance.Model.removeEventListener(EmailEvent.INIT_EMAIL, $m(this, "__updateEmail"));
    PlayerManager.Instance.removeEventListener(PlayerManager.SELF_GIFT_INFO_CHANGE, $m(this, "__upView"));
    if (this.BG) {
      ObjectUtils.disposeObject(this.BG);
    }
    this.BG = null;
    if (this._portrait) {
      this._portrait.dispose();
    }
    this._portrait = null;
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._levelBackground) {
      ObjectUtils.disposeObject(this._levelBackground);
    }
    this._levelBackground = null;
    if (this._level) {
      ObjectUtils.disposeObject(this._level);
    }
    this._level = null;
    if (this._levelProgress) {
      ObjectUtils.disposeObject(this._levelProgress);
    }
    this._levelProgress = null;
    if (this._totalGiftBackground) {
      ObjectUtils.disposeObject(this._totalGiftBackground);
    }
    this._totalGiftBackground = null;
    if (this._totalGiftShow) {
      ObjectUtils.disposeObject(this._totalGiftShow);
    }
    this._totalGiftShow = null;
    if (this._goEmail) {
      ObjectUtils.disposeObject(this._goEmail);
    }
    this._goEmail = null;
    if (this._emailShine) {
      EffectManager.Instance.removeEffect(this._emailShine);
    }
    this._emailShine = null;
    if (this._totalGiftShowNum) {
      ObjectUtils.disposeObject(this._totalGiftShowNum);
    }
    this._totalGiftShowNum = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GiftBannerView, "giftSystem.view.GiftBannerView", {
  implements: [Disposeable],
  fields(this: GiftBannerView) {
    this.BG ??= null;
    this._portrait ??= null;
    this._name ??= null;
    this._level ??= null;
    this._levelProgress ??= null;
    this._totalGiftShow ??= null;
    this._totalGiftShowNum ??= null;
    this._levelBackground ??= null;
    this._goEmail ??= null;
    this._emailShine ??= null;
    this._totalGiftBackground ??= null;
    this._info ??= null;
  },
  describe: "a:info:ddt.data.player::PlayerInfo:writeonly",
});
