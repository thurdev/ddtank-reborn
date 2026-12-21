// Gerado de `vip/view/VipFrameHead.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { OneLineTip } from "../../ddt/view/tips/OneLineTip";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../VipController";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { VipLevelIcon } from "../../ddt/view/common/VipLevelIcon";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { LevelProgress } from "../../bagAndInfo/info/LevelProgress";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { PlayerPortraitView } from "../../ddt/view/PlayerPortraitView";
import type { VIPHelpFrame } from "./VIPHelpFrame";
import type { Point } from "@ddt/flash/geom/Point";

export class VipFrameHead extends Sprite {
  declare _topBG: Scale9CornerImage;
  declare _selfName: FilterFrameText;
  declare _vipName: GradientText;
  declare _vipIcon: VipLevelIcon;
  declare _ClockImg: Bitmap;
  declare _dueTime: FilterFrameText;
  declare _vipLevelProgress: LevelProgress;
  declare _vipHelpBtn: BaseButton;
  declare _selfLevel: FilterFrameText;
  declare _nextLevel: FilterFrameText;
  declare _dueDataWord: Bitmap;
  declare _dueData: FilterFrameText;
  declare _DueTipSprite: Sprite;
  declare _DueTip: OneLineTip;
  declare _portrait: PlayerPortraitView;
  declare _isVipRechargeShow: boolean;
  declare _helpFrame: VIPHelpFrame;

  static eachLevelEXP: any[] = [0, 150, 350, 700, 1250, 2050, 3050, 4250, 5650];

  constructor(param1: boolean = false) {
    super();
    $init(this);
    this._isVipRechargeShow = param1;
    this.init();
  }

  init(): void {
    this._topBG = ComponentFactory.Instance.creatComponentByStylename("VIPFrame.topBG");
    if (this._isVipRechargeShow) {
      this._topBG.width = 355;
    }
    this._selfName = ComponentFactory.Instance.creat("VipStatusView.name");
    this._vipIcon = ComponentFactory.Instance.creatCustomObject("VipStatusView.vipIcon");
    this._ClockImg = ComponentFactory.Instance.creatBitmap("asset.vip.timeBitmap");
    this._dueTime = ComponentFactory.Instance.creat("VIPFrame.dueTime");
    this._vipLevelProgress = ComponentFactory.Instance.creat("VIPFrame.vipLevelProgress");
    if (!this._isVipRechargeShow) {
      this._dueDataWord = ComponentFactory.Instance.creatBitmap("asset.vip.dueDate");
      this._dueData = ComponentFactory.Instance.creat("VipStatusView.dueDate");
      this._vipHelpBtn = ComponentFactory.Instance.creatComponentByStylename("VipStatusView.vipHelp");
    }
    this._selfLevel = ComponentFactory.Instance.creat("VipStatusView.selfLevel");
    this._nextLevel = ComponentFactory.Instance.creat("VipStatusView.nextLevel");
    this._portrait = ComponentFactory.Instance.creatCustomObject("vip.PortraitView", ["right"]);
    this._portrait.info = PlayerManager.Instance.Self;
    this.addChild(this._topBG);
    this.addChild(this._portrait);
    this.addChild(this._ClockImg);
    this.addChild(this._dueTime);
    this.addChild(this._vipLevelProgress);
    if (!this._isVipRechargeShow) {
      this.addChild(this._vipHelpBtn);
      this.addChild(this._dueDataWord);
      this.addChild(this._dueData);
    }
    this.addChild(this._selfLevel);
    this.addChild(this._nextLevel);
    this.addTipSprite();
    this.upView();
    this.addEvent();
  }

  addTipSprite(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this._DueTipSprite = new Sprite();
    this._DueTipSprite.graphics.beginFill(0, 0);
    this._DueTipSprite.graphics.drawRect(0, 0, 75, 35);
    this._DueTipSprite.graphics.endFill();
    _loc1_ = ComponentFactory.Instance.creatCustomObject("Vip.DueTipSpritePos");
    this._DueTipSprite.x = _loc1_.x;
    this._DueTipSprite.y = _loc1_.y;
    this.addChild(this._DueTipSprite);
    this._DueTip = new OneLineTip();
    this.addChild(this._DueTip);
    this._DueTip.x = this._ClockImg.x;
    this._DueTip.y = this._ClockImg.y + 25;
    this._DueTip.visible = false;
  }

  addEvent(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    if (this._vipHelpBtn) {
      this._vipHelpBtn.addEventListener(MouseEvent.CLICK, $m(this, "__showHelpFrame"));
    }
    this._DueTipSprite.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "__showDueTip"));
    this._DueTipSprite.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "__hideDueTip"));
  }

  removeEvent(): void {
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    if (this._vipHelpBtn) {
      this._vipHelpBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__showHelpFrame"));
    }
    if (this._DueTipSprite) {
      this._DueTipSprite.removeEventListener(MouseEvent.MOUSE_OVER, $m(this, "__showDueTip"));
      this._DueTipSprite.removeEventListener(MouseEvent.MOUSE_OUT, $m(this, "__hideDueTip"));
    }
  }

  __showDueTip(param1: MouseEvent): void {
    this._DueTip.visible = true;
  }

  __hideDueTip(param1: MouseEvent): void {
    this._DueTip.visible = false;
  }

  __showHelpFrame(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._helpFrame = ComponentFactory.Instance.creatComponentByStylename("vip.viphelpFrame");
    this._helpFrame.show();
    this._helpFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    this._helpFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this._helpFrame.dispose();
        this._helpFrame = null;
    }
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("isVip") || param1.changedProperties.get("VipExpireDay") || param1.changedProperties.get("VIPNextLevelDaysNeeded")) {
      this.upView();
    }
  }

  upView(): void {
    var _loc3_: Date = null;
    if (PlayerManager.Instance.Self.VIPLevel != 9) {
      this._DueTip.tipData = LanguageMgr.GetTranslation("ddt.vip.dueTime.tip", PlayerManager.Instance.Self.VIPNextLevelDaysNeeded, PlayerManager.Instance.Self.VIPLevel + 1);
    }
    else {
      this._DueTip.tipData = LanguageMgr.GetTranslation("ddt.vip.vipIcon.upGradFull");
    }
    if (!PlayerManager.Instance.Self.IsVIP && PlayerManager.Instance.Self.VIPExp <= 0) {
      this._DueTip.tipData = LanguageMgr.GetTranslation("ddt.vip.vipFrame.youarenovip");
    }
    this._selfName.text = PlayerManager.Instance.Self.NickName;
    if (PlayerManager.Instance.Self.IsVIP) {
      if (this._vipName) {
        ObjectUtils.disposeObject(this._vipName);
      }
      this._vipName = VipController.instance.getVipNameTxt(263, PlayerManager.Instance.Self.typeVIP);
      this._vipName.x = this._selfName.x;
      this._vipName.y = this._selfName.y;
      this._vipName.text = this._selfName.text;
      this.addChild(this._vipName);
      DisplayUtils.removeDisplay(this._selfName);
    }
    else {
      this.addChild(this._selfName);
      DisplayUtils.removeDisplay(this._vipName);
    }
    this._vipIcon.setInfo(PlayerManager.Instance.Self, true, true);
    this._vipIcon.x = this._selfName.x + this._selfName.textWidth + 15;
    this.addChild(this._vipIcon);
    this._selfLevel.text = "LV" + PlayerManager.Instance.Self.VIPLevel;
    this._nextLevel.text = "LV" + (PlayerManager.Instance.Self.VIPLevel + 1);
    if (!this._isVipRechargeShow) {
      _loc3_ = $as(PlayerManager.Instance.Self.VIPExpireDay, Date);
      this._dueData.text = _loc3_.fullYear + "-" + (_loc3_.month + 1) + "-" + _loc3_.date;
    }
    if (!PlayerManager.Instance.Self.IsVIP && !this._isVipRechargeShow) {
      this._dueData.text = "";
    }
    if (PlayerManager.Instance.Self.VIPLevel == 9) {
      this._nextLevel.text = "";
    }
    if (!PlayerManager.Instance.Self.IsVIP && PlayerManager.Instance.Self.VIPExp <= 0) {
      this._dueTime.text = 0 + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.day");
    }
    else {
      this._dueTime.text = PlayerManager.Instance.Self.VIPNextLevelDaysNeeded + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.day");
    }
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    if (PlayerManager.Instance.Self.VIPLevel == 9) {
      _loc2_ = 1;
      _loc1_ = 1;
    }
    else {
      _loc1_ = int(PlayerManager.Instance.Self.VIPExp - ServerConfigManager.instance.VIPExpNeededForEachLv[PlayerManager.Instance.Self.VIPLevel - 1]);
      _loc2_ = int(ServerConfigManager.instance.VIPExpNeededForEachLv[PlayerManager.Instance.Self.VIPLevel] - ServerConfigManager.instance.VIPExpNeededForEachLv[PlayerManager.Instance.Self.VIPLevel - 1]);
    }
    this._vipLevelProgress.setProgress(_loc1_, _loc2_);
    this._vipLevelProgress.labelText = PlayerManager.Instance.Self.VIPExp.toString();
    this.grayOrLightVIP();
  }

  grayOrLightVIP(): void {
    if (!PlayerManager.Instance.Self.IsVIP) {
      this._vipIcon.filters = ComponentFactory.Instance.creatFilters("grayFilter");
      this._vipLevelProgress.filters = ComponentFactory.Instance.creatFilters("grayFilter");
    }
    else {
      this._vipIcon.filters = null;
      this._vipLevelProgress.filters = null;
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._topBG) {
      ObjectUtils.disposeObject(this._topBG);
    }
    this._topBG = null;
    if (this._vipIcon) {
      ObjectUtils.disposeObject(this._vipIcon);
    }
    this._vipIcon = null;
    if (this._ClockImg) {
      ObjectUtils.disposeObject(this._ClockImg);
    }
    this._ClockImg = null;
    if (this._dueTime) {
      ObjectUtils.disposeObject(this._dueTime);
    }
    this._dueTime = null;
    if (this._vipLevelProgress) {
      ObjectUtils.disposeObject(this._vipLevelProgress);
    }
    this._vipLevelProgress = null;
    if (this._vipHelpBtn) {
      ObjectUtils.disposeObject(this._vipHelpBtn);
      this._vipHelpBtn = null;
    }
    if (this._selfLevel) {
      ObjectUtils.disposeObject(this._selfLevel);
    }
    this._selfLevel = null;
    if (this._nextLevel) {
      ObjectUtils.disposeObject(this._nextLevel);
    }
    this._nextLevel = null;
    if (this._vipName) {
      ObjectUtils.disposeObject(this._vipName);
    }
    this._vipName = null;
    if (this._DueTipSprite) {
      ObjectUtils.disposeObject(this._DueTipSprite);
    }
    this._DueTipSprite = null;
    if (this._DueTip) {
      ObjectUtils.disposeObject(this._DueTip);
    }
    this._DueTip = null;
    if (this._dueDataWord) {
      ObjectUtils.disposeObject(this._dueDataWord);
    }
    this._dueDataWord = null;
    if (this._dueData) {
      ObjectUtils.disposeObject(this._dueData);
    }
    this._dueData = null;
    if (this._helpFrame) {
      this._helpFrame.dispose();
    }
    this._helpFrame = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(VipFrameHead, "vip.view.VipFrameHead", {
  implements: [Disposeable],
  fields(this: VipFrameHead) {
    this._topBG ??= null;
    this._selfName ??= null;
    this._vipName ??= null;
    this._vipIcon ??= null;
    this._ClockImg ??= null;
    this._dueTime ??= null;
    this._vipLevelProgress ??= null;
    this._vipHelpBtn ??= null;
    this._selfLevel ??= null;
    this._nextLevel ??= null;
    this._dueDataWord ??= null;
    this._dueData ??= null;
    this._DueTipSprite ??= null;
    this._DueTip ??= null;
    this._portrait ??= null;
    this._isVipRechargeShow = false;
    this._helpFrame ??= null;
  },
});
