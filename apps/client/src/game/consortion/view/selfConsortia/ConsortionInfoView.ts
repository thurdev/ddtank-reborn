// Gerado de `consortion/view/selfConsortia/ConsortionInfoView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { BuyBadgeButton } from "./BuyBadgeButton";
import { BuildingLevelItem } from "./BuildingLevelItem";
import { PositionUtils } from "../../../ddt/utils/PositionUtils";
import { ConsortionModel } from "../../ConsortionModel";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../../ddt/events/PlayerPropertyEvent";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import { ConsortionEvent } from "../../event/ConsortionEvent";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { VipController } from "../../../vip/VipController";
import { DisplayUtils } from "../../../com/pickgliss/utils/DisplayUtils";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { ScaleFrameImage } from "../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { GradientText } from "../../../com/pickgliss/ui/text/GradientText";
import type { FilterFrameTextWithTips } from "../../../com/pickgliss/ui/text/FilterFrameTextWithTips";
import type { ConsortiaInfo } from "../../../ddt/data/ConsortiaInfo";

export class ConsortionInfoView extends Sprite {
  declare _badgeBtn: BuyBadgeButton;
  declare _shopIcon: BuildingLevelItem;
  declare _storeIcon: BuildingLevelItem;
  declare _bankIcon: BuildingLevelItem;
  declare _skillIcon: BuildingLevelItem;
  declare _infoWordBG: MutipleImage;
  declare _level: ScaleFrameImage;
  declare _consortionName: FilterFrameText;
  declare _chairmanName: FilterFrameText;
  declare _vipChairman: GradientText;
  declare _count: FilterFrameText;
  declare _riches: FilterFrameText;
  declare _honor: FilterFrameText;
  declare _repute: FilterFrameText;
  declare _weekPay: FilterFrameTextWithTips;
  declare _consortiaInfo: ConsortiaInfo;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._badgeBtn = new BuyBadgeButton();
    PositionUtils.setPos(this._badgeBtn, "consortiaBadgeBtn.pos");
    this._shopIcon = new BuildingLevelItem(ConsortionModel.SHOP);
    PositionUtils.setPos(this._shopIcon, "shopIcon.pos");
    this._storeIcon = new BuildingLevelItem(ConsortionModel.STORE);
    PositionUtils.setPos(this._storeIcon, "storeIcon.pos");
    this._bankIcon = new BuildingLevelItem(ConsortionModel.BANK);
    PositionUtils.setPos(this._bankIcon, "bankIcon.pos");
    this._skillIcon = new BuildingLevelItem(ConsortionModel.SKILL);
    PositionUtils.setPos(this._skillIcon, "skillIcon.pos");
    this._infoWordBG = ComponentFactory.Instance.creatComponentByStylename("consortion.wordBG");
    this._level = ComponentFactory.Instance.creatComponentByStylename("consortion.level");
    this._consortionName = ComponentFactory.Instance.creatComponentByStylename("consortion.name");
    this._chairmanName = ComponentFactory.Instance.creatComponentByStylename("consortion.chairmanName");
    this._count = ComponentFactory.Instance.creatComponentByStylename("consortion.count");
    this._riches = ComponentFactory.Instance.creatComponentByStylename("consortion.riches");
    this._honor = ComponentFactory.Instance.creatComponentByStylename("consortion.offer");
    this._repute = ComponentFactory.Instance.creatComponentByStylename("consortion.repute");
    this._weekPay = ComponentFactory.Instance.creatComponentByStylename("consortion.weekPay");
    this._weekPay.mouseEnabled = true;
    this._weekPay.selectable = false;
    this.addChild(this._badgeBtn);
    this.addChild(this._shopIcon);
    this.addChild(this._storeIcon);
    this.addChild(this._bankIcon);
    this.addChild(this._skillIcon);
    this.addChild(this._infoWordBG);
    this.addChild(this._level);
    this.addChild(this._consortionName);
    this.addChild(this._count);
    this.addChild(this._riches);
    this.addChild(this._honor);
    this.addChild(this._repute);
    this.addChild(this._weekPay);
    this.consortionInfo = PlayerManager.Instance.Self.consortiaInfo;
  }

  initEvent(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "_consortiaInfoChange"));
    PlayerManager.Instance.Self.consortiaInfo.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__consortiaInfoPropChange"));
    ConsortionModelControl.Instance.model.addEventListener(ConsortionEvent.LEVEL_UP_RULE_CHANGE, $m(this, "_levelUpRuleChange"));
  }

  removeEvent(): void {
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "_consortiaInfoChange"));
    PlayerManager.Instance.Self.consortiaInfo.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__consortiaInfoPropChange"));
    ConsortionModelControl.Instance.model.removeEventListener(ConsortionEvent.LEVEL_UP_RULE_CHANGE, $m(this, "_levelUpRuleChange"));
  }

  _levelUpRuleChange(param1: ConsortionEvent): void {
    this.setWeekyPay();
  }

  _consortiaInfoChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("consortiaInfo")) {
      this.consortionInfo = PlayerManager.Instance.Self.consortiaInfo;
    }
  }

  __consortiaInfoPropChange(param1: PlayerPropertyEvent): void {
    this.consortionInfo = PlayerManager.Instance.Self.consortiaInfo;
  }

  setWeekyPay(): void {
    if (this._consortiaInfo && this._consortiaInfo.Level != 0 && ConsortionModelControl.Instance.model.levelUpData != null) {
      this._weekPay.text = String(ConsortionModelControl.Instance.model.getLevelData(this._consortiaInfo.Level).Deduct);
      if (this._weekPay.text != "") {
        this._weekPay.mouseEnabled = true;
      }
      else {
        this._weekPay.mouseEnabled = false;
      }
      this._weekPay.tipData = StringHelper.parseTime(this._consortiaInfo.DeductDate, 7);
    }
  }

  set consortionInfo(param1: ConsortiaInfo) {
    var _loc2_: TextFormat = null;
    this._consortiaInfo = param1;
    if (param1.ConsortiaID != 0) {
      this._shopIcon.mouseChildren = this._shopIcon.mouseEnabled = this._storeIcon.mouseChildren = this._storeIcon.mouseEnabled = this._bankIcon.mouseChildren = this._bankIcon.mouseEnabled = this._skillIcon.mouseChildren = this._skillIcon.mouseEnabled = true;
      this._shopIcon.tipData = param1.ShopLevel;
      this._storeIcon.tipData = param1.SmithLevel;
      this._bankIcon.tipData = param1.StoreLevel;
      this._skillIcon.tipData = param1.BufferLevel;
      this._level.setFrame(param1.Level);
      this._consortionName.text = param1.ConsortiaName;
      if (param1.ChairmanIsVIP) {
        ObjectUtils.disposeObject(this._vipChairman);
        this._vipChairman = VipController.instance.getVipNameTxt(142, param1.ChairmanTypeVIP);
        _loc2_ = new TextFormat();
        _loc2_.align = "center";
        _loc2_.bold = true;
        this._vipChairman.textField.defaultTextFormat = _loc2_;
        this._vipChairman.textSize = 18;
        this._vipChairman.x = this._chairmanName.x;
        this._vipChairman.y = this._chairmanName.y;
        this._vipChairman.text = param1.ChairmanName;
        this.addChild(this._vipChairman);
        DisplayUtils.removeDisplay(this._chairmanName);
      }
      else {
        this._chairmanName.text = param1.ChairmanName;
        this.addChild(this._chairmanName);
        DisplayUtils.removeDisplay(this._vipChairman);
      }
      this._count.text = String(param1.Count);
      this._riches.text = String(param1.Riches);
      this._honor.text = String(param1.Honor);
      this._repute.text = String(param1.Repute);
      this._badgeBtn.badgeID = param1.BadgeID;
      this.setWeekyPay();
    }
    else {
      this._weekPay.mouseEnabled = false;
      this._shopIcon.mouseChildren = this._shopIcon.mouseEnabled = this._storeIcon.mouseChildren = this._storeIcon.mouseEnabled = this._bankIcon.mouseChildren = this._bankIcon.mouseEnabled = this._skillIcon.mouseChildren = this._skillIcon.mouseEnabled = false;
    }
  }

  dispose(): void {
    this.removeEvent();
    this._badgeBtn.dispose();
    this._badgeBtn = null;
    ObjectUtils.disposeAllChildren(this);
    this._shopIcon = null;
    this._storeIcon = null;
    this._bankIcon = null;
    this._skillIcon = null;
    this._infoWordBG = null;
    this._level = null;
    this._consortionName = null;
    this._chairmanName = null;
    this._vipChairman = null;
    this._count = null;
    this._riches = null;
    this._honor = null;
    this._repute = null;
    this._weekPay = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionInfoView, "consortion.view.selfConsortia.ConsortionInfoView", {
  implements: [Disposeable],
  fields(this: ConsortionInfoView) {
    this._badgeBtn ??= null;
    this._shopIcon ??= null;
    this._storeIcon ??= null;
    this._bankIcon ??= null;
    this._skillIcon ??= null;
    this._infoWordBG ??= null;
    this._level ??= null;
    this._consortionName ??= null;
    this._chairmanName ??= null;
    this._vipChairman ??= null;
    this._count ??= null;
    this._riches ??= null;
    this._honor ??= null;
    this._repute ??= null;
    this._weekPay ??= null;
    this._consortiaInfo ??= null;
  },
});
