// Gerado de `firstRecharge/FirstRechargeFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../com/pickgliss/ui/controls/Frame";
import { ServerConfigManager } from "../ddt/manager/ServerConfigManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../ddt/utils/PositionUtils";
import { FirstRechargeManager } from "./FirstRechargeManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { BagCell } from "../bagAndInfo/cell/BagCell";
import { ClassUtils } from "../com/pickgliss/utils/ClassUtils";
import { ItemManager } from "../ddt/manager/ItemManager";
import { SoundManager } from "../ddt/manager/SoundManager";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleBitmapImage } from "../com/pickgliss/ui/image/ScaleBitmapImage";
import type { SimpleBitmapButton } from "../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { Event } from "@ddt/flash/events/Event";
import type { Point } from "@ddt/flash/geom/Point";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class FirstRechargeFrame extends Frame {
  declare _bg: Bitmap;
  declare _bottom: ScaleBitmapImage;
  declare _getAwardBtn: SimpleBitmapButton;
  declare _contentTxt: FilterFrameText;
  declare _anyMoneyTxt: FilterFrameText;
  declare _scaleTxt: FilterFrameText;
  declare _moneyTxt: FilterFrameText;
  declare _getTxt: FilterFrameText;
  declare _valueTxt: FilterFrameText;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc1_: any[] = null;
    _loc1_ = ServerConfigManager.instance.getFirstRechargeRebateAndValue();
    this.titleText = LanguageMgr.GetTranslation("firstrecharge.mainframe.title");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.firstrecharge.frame.bg");
    this.addToContent(this._bg);
    this._bottom = ComponentFactory.Instance.creatComponentByStylename("firstrecharge.mainframe.bottom");
    this.addToContent(this._bottom);
    this._getAwardBtn = ComponentFactory.Instance.creatComponentByStylename("firstrecharge.mainframe.getAwardBtn");
    this.addToContent(this._getAwardBtn);
    this._contentTxt = ComponentFactory.Instance.creatComponentByStylename("firstrecharge.mainframe.contentText");
    this.addToContent(this._contentTxt);
    this._contentTxt.htmlText = LanguageMgr.GetTranslation("firstrecharge.mainframe.contentTxt", _loc1_[0], _loc1_[1]);
    this._anyMoneyTxt = ComponentFactory.Instance.creatComponentByStylename("firstrecharge.mainframe.contentDetailText");
    PositionUtils.setPos(this._anyMoneyTxt, "firstrecharge.mainframe.anymoney.pos");
    this._anyMoneyTxt.text = LanguageMgr.GetTranslation("firstrecharge.mainframe.contentTxtAnymoney");
    this._scaleTxt = ComponentFactory.Instance.creatComponentByStylename("firstrecharge.mainframe.contentDetailText");
    PositionUtils.setPos(this._scaleTxt, "firstrecharge.mainframe.scale.pos");
    this._scaleTxt.text = LanguageMgr.GetTranslation("firstrecharge.mainframe.contentTxtScale", _loc1_[0]);
    this._moneyTxt = ComponentFactory.Instance.creatComponentByStylename("firstrecharge.mainframe.contentDetailText");
    PositionUtils.setPos(this._moneyTxt, "firstrecharge.mainframe.money.pos");
    this._moneyTxt.text = LanguageMgr.GetTranslation("firstrecharge.mainframe.contentTxtMoney");
    this._getTxt = ComponentFactory.Instance.creatComponentByStylename("firstrecharge.mainframe.contentDetailText");
    PositionUtils.setPos(this._getTxt, "firstrecharge.mainframe.get.pos");
    this._getTxt.text = LanguageMgr.GetTranslation("firstrecharge.mainframe.contentTxtGet");
    this._valueTxt = ComponentFactory.Instance.creatComponentByStylename("firstrecharge.mainframe.contentDetailText");
    PositionUtils.setPos(this._valueTxt, "firstrecharge.mainframe.value.pos");
    this._valueTxt.text = LanguageMgr.GetTranslation("firstrecharge.mainframe.contentTxtValue", _loc1_[1]);
    this._getAwardBtn.enable = FirstRechargeManager.instance.isRecharged;
    this.setInfo();
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._getAwardBtn.addEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
    FirstRechargeManager.instance.addEventListener(FirstRechargeManager.update_event, $m(this, "__updateView"));
  }

  __updateView(param1: Event): void {
    this._getAwardBtn.enable = FirstRechargeManager.instance.isRecharged == true && FirstRechargeManager.instance.isGetAward == false;
  }

  setInfo(): void {
    var _loc1_: any[] = null;
    var _loc2_: Point = null;
    var _loc3_: Point = null;
    var _loc4_: number = 0;
    var _loc5_: MovieClip = null;
    _loc1_ = null;
    _loc2_ = null;
    _loc3_ = null;
    _loc4_ = 0;
    _loc5_ = null;
    var _loc6_: InventoryItemInfo = null;
    var _loc7_: BagCell = null;
    _loc1_ = FirstRechargeManager.instance.awardList;
    _loc2_ = PositionUtils.creatPoint("firstrecharge.mainframe.cell.pos");
    _loc3_ = PositionUtils.creatPoint("firstrecharge.mainframe.cellshine.pos");
    _loc4_ = 0;
    while (_loc4_ < _loc1_.length) {
      _loc5_ = ClassUtils.CreatInstance("asset.firstcharge.frame.awardcell.shine");
      _loc5_.x = _loc3_.x + _loc4_ * 72;
      _loc5_.y = _loc3_.y;
      this.addToContent(_loc5_);
      _loc6_ = new InventoryItemInfo();
      _loc6_.TemplateID = int(_loc1_[_loc4_].TemplateID);
      _loc6_.Count = int(_loc1_[_loc4_].Count);
      _loc6_.StrengthenLevel = int(_loc1_[_loc4_].StrengthLevel);
      _loc6_.AttackCompose = int(_loc1_[_loc4_].AttackCompose);
      _loc6_.DefendCompose = int(_loc1_[_loc4_].DefendCompose);
      _loc6_.LuckCompose = int(_loc1_[_loc4_].LuckCompose);
      _loc6_.AgilityCompose = int(_loc1_[_loc4_].AgilityCompose);
      _loc6_.IsBinds = _loc1_[_loc4_].IsBind;
      _loc6_.ValidDate = Number(_loc1_[_loc4_].ValidDate);
      ItemManager.fill(_loc6_);
      _loc7_ = new BagCell(0, _loc6_, true, ComponentFactory.Instance.creatBitmap("asset.firstcharge.frame.awardcell.bg"), false);
      _loc7_.setCount(_loc1_[_loc4_].Count);
      _loc7_.x = _loc2_.x + _loc4_ * 72;
      _loc7_.y = _loc2_.y;
      this.addToContent(_loc7_);
      _loc4_++;
    }
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK) {
      SoundManager.instance.play("008");
      if (FirstRechargeManager.instance.isGetAward) {
        FirstRechargeManager.instance.removeIcon();
      }
      this.dispose();
    }
  }

  __getAward(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (FirstRechargeManager.instance.isRecharged) {
      GameInSocketOut.sendFirstRechargeGetAward(FirstRechargeManager.instance.FIRSTRECHARGE_TYPE);
    }
    else {
      LeavePageManager.showFirstFillFrame();
    }
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._getAwardBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__getAward"));
    FirstRechargeManager.instance.removeEventListener(FirstRechargeManager.update_event, $m(this, "__updateView"));
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._bottom) {
      ObjectUtils.disposeObject(this._bottom);
    }
    this._bottom = null;
    if (this._getAwardBtn) {
      ObjectUtils.disposeObject(this._getAwardBtn);
    }
    this._getAwardBtn = null;
    if (this._contentTxt) {
      ObjectUtils.disposeObject(this._contentTxt);
    }
    this._contentTxt = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FirstRechargeFrame, "firstRecharge.FirstRechargeFrame", {
  fields(this: FirstRechargeFrame) {
    this._bg ??= null;
    this._bottom ??= null;
    this._getAwardBtn ??= null;
    this._contentTxt ??= null;
    this._anyMoneyTxt ??= null;
    this._scaleTxt ??= null;
    this._moneyTxt ??= null;
    this._getTxt ??= null;
    this._valueTxt ??= null;
  },
});
