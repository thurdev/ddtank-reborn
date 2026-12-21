// Gerado de `totem/view/TotemRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TotemSignTxtCell } from "./TotemSignTxtCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { TotemManager } from "../TotemManager";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TotemRightViewIconTxtCell } from "./TotemRightViewIconTxtCell";
import type { TotemRightViewTxtTxtCell } from "./TotemRightViewTxtTxtCell";
import type { HonorUpIcon } from "./HonorUpIcon";
import type { TotemDataVo } from "../data/TotemDataVo";
import type { TotemRightViewIconTxtDragonBoatCell } from "./TotemRightViewIconTxtDragonBoatCell";

export class TotemRightView extends Sprite {
  declare _bg: Bitmap;
  declare _lvTxt: FilterFrameText;
  declare _titleTxt1: FilterFrameText;
  declare _honorTxt1: TotemRightViewIconTxtCell;
  declare _expTxt1: TotemRightViewIconTxtCell;
  declare _titleTxt2: FilterFrameText;
  declare _honorTxt2: TotemRightViewIconTxtCell;
  declare _expTxt2: TotemRightViewIconTxtCell;
  declare _titleTxt3: FilterFrameText;
  declare _propertyList: TotemRightViewTxtTxtCell[];
  declare _tipTxt: FilterFrameText;
  declare _honorUpIcon: HonorUpIcon;
  declare _nextInfo: TotemDataVo;
  declare _totemRightViewIconTxtDragonBoatCell: TotemRightViewIconTxtDragonBoatCell;
  declare _totemSignTxt: FilterFrameText;
  declare _totemSignTxtCell: TotemSignTxtCell;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc1_: TotemRightViewTxtTxtCell = null;
    var _loc2_: number = 0;
    _loc1_ = null;
    _loc2_ = 0;
    _loc1_ = null;
    _loc2_ = 0;
    _loc1_ = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.totem.rightView.bg");
    this._lvTxt = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.lvTxt");
    this._titleTxt1 = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.titleTxt1");
    this._titleTxt1.text = LanguageMgr.GetTranslation("ddt.totem.rightView.titleTxt1");
    this._honorTxt1 = ComponentFactory.Instance.creatCustomObject("TotemRightViewIconTxtCell.honor1");
    this._expTxt1 = ComponentFactory.Instance.creatCustomObject("TotemRightViewIconTxtCell.exp1");
    this._titleTxt2 = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.titleTxt2");
    this._titleTxt2.text = LanguageMgr.GetTranslation("ddt.totem.rightView.titleTxt2");
    this._honorTxt2 = ComponentFactory.Instance.creatCustomObject("TotemRightViewIconTxtCell.honor2");
    this._expTxt2 = ComponentFactory.Instance.creatCustomObject("TotemRightViewIconTxtCell.exp2");
    this._titleTxt3 = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.titleTxt3");
    this._titleTxt3.text = LanguageMgr.GetTranslation("ddt.totem.rightView.titleTxt3");
    this._tipTxt = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.tipTxt");
    this._tipTxt.text = LanguageMgr.GetTranslation("ddt.totem.rightView.tipTxt");
    this._honorUpIcon = ComponentFactory.Instance.creatCustomObject("totem.honorUpIcon");
    this._totemSignTxt = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.totemSignTxt");
    this._totemSignTxtCell = ComponentFactory.Instance.creatCustomObject("totem.totemSignTxtCell");
    this.addChild(this._bg);
    this.addChild(this._lvTxt);
    this.addChild(this._titleTxt1);
    this.addChild(this._honorTxt1);
    this.addChild(this._expTxt1);
    this.addChild(this._titleTxt2);
    this.addChild(this._honorTxt2);
    this.addChild(this._expTxt2);
    this.addChild(this._titleTxt3);
    this.addChild(this._tipTxt);
    this._propertyList = [];
    _loc2_ = 1;
    while (_loc2_ <= 7) {
      _loc1_ = ComponentFactory.Instance.creatCustomObject("TotemRightViewTxtTxtCell" + _loc2_);
      _loc1_.show(_loc2_);
      _loc1_.x = 44 + (_loc2_ - 1) % 2 * 110;
      _loc1_.y = 328 + int((_loc2_ - 1) / 2) * 21;
      this.addChild(_loc1_);
      this._propertyList.push(_loc1_);
      _loc2_++;
    }
    this.addChild(this._honorUpIcon);
    this.addChild(this._totemSignTxt);
    this.addChild(this._totemSignTxtCell);
    this._honorTxt1.show(2);
    this._expTxt1.show(1);
    this._honorTxt2.show(2);
    this._expTxt2.show(1);
    this.refreshView();
  }

  initEvent(): void {
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "propertyChangeHandler"));
  }

  refreshView(): void {
    var _loc1_: number = NaN;
    this._totemSignTxtCell.updateData();
    var _loc2_: number = TotemManager.instance.getTotemPointLevel(PlayerManager.Instance.Self.totemId);
    this._lvTxt.text = LanguageMgr.GetTranslation("ddt.totem.rightView.lvTxt", TotemManager.instance.getCurrentLv(_loc2_));
    this._nextInfo = TotemManager.instance.getNextInfoByLevel(_loc2_);
    if (this._nextInfo) {
      this._honorTxt1.refresh(this._nextInfo.ConsumeHonor);
      this._expTxt1.refresh(this._nextInfo.ConsumeExp);
      _loc1_ = Math.round(this._nextInfo.ConsumeExp * (ServerConfigManager.instance.totemSignDiscount / 100));
      this._expTxt1.clearTextLine();
      this._totemSignTxt.htmlText = LanguageMgr.GetTranslation("ddt.totem.rightViewTotemSignTxt", _loc1_, _loc1_);
    }
    else {
      this._honorTxt1.refresh(0);
      this._expTxt1.refresh(0);
    }
    this.refreshHonorTxt();
    this.refreshGPTxt();
    var _loc3_: number = 0;
    while (_loc3_ < 7) {
      this._propertyList[_loc3_].refresh();
      _loc3_++;
    }
  }

  refreshHonorTxt(): void {
    var _loc1_: boolean = false;
    if (this._nextInfo && PlayerManager.Instance.Self.myHonor < this._nextInfo.ConsumeHonor) {
      _loc1_ = true;
    }
    var _loc2_: number = PlayerManager.Instance.Self.myHonor;
    this._honorTxt2.refresh(PlayerManager.Instance.Self.myHonor, _loc1_);
  }

  refreshGPTxt(): void {
    var _loc1_: boolean = false;
    var _loc2_: number = 0;
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    if (this._nextInfo) {
      _loc1_ = false;
      _loc2_ = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(TotemSignTxtCell.TOTEM_SIGN, true);
      if (_loc2_ > (_loc4_ = Number(Math.round(this._nextInfo.ConsumeExp * (ServerConfigManager.instance.totemSignDiscount / 100))))) {
        _loc2_ = int(_loc4_);
      }
      if (this._nextInfo && PlayerManager.Instance.Self.Money + _loc2_ < this._nextInfo.ConsumeExp) {
        _loc1_ = true;
      }
      this._expTxt2.refresh(PlayerManager.Instance.Self.Money, _loc1_);
    }
    else {
      this._expTxt2.refresh(PlayerManager.Instance.Self.Money, false);
    }
  }

  propertyChangeHandler(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("myHonor")) {
      this.refreshHonorTxt();
    }
    if (param1.changedProperties.get("GP")) {
      this.refreshGPTxt();
    }
  }

  removeEvent(): void {
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "propertyChangeHandler"));
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._totemSignTxt);
    this._totemSignTxt = null;
    ObjectUtils.disposeAllChildren(this._totemSignTxtCell);
    ObjectUtils.disposeObject(this._totemSignTxtCell);
    this._totemSignTxtCell = null;
    ObjectUtils.disposeAllChildren(this);
    this._nextInfo = null;
    this._bg = null;
    this._lvTxt = null;
    this._titleTxt1 = null;
    this._honorTxt1 = null;
    this._expTxt1 = null;
    this._titleTxt2 = null;
    this._honorTxt2 = null;
    this._expTxt2 = null;
    this._titleTxt3 = null;
    this._tipTxt = null;
    this._propertyList = null;
    this._honorUpIcon = null;
    this._totemRightViewIconTxtDragonBoatCell = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemRightView, "totem.view.TotemRightView", {
  implements: [Disposeable],
  fields(this: TotemRightView) {
    this._bg ??= null;
    this._lvTxt ??= null;
    this._titleTxt1 ??= null;
    this._honorTxt1 ??= null;
    this._expTxt1 ??= null;
    this._titleTxt2 ??= null;
    this._honorTxt2 ??= null;
    this._expTxt2 ??= null;
    this._titleTxt3 ??= null;
    this._propertyList ??= null;
    this._tipTxt ??= null;
    this._honorUpIcon ??= null;
    this._nextInfo ??= null;
    this._totemRightViewIconTxtDragonBoatCell ??= null;
    this._totemSignTxt ??= null;
    this._totemSignTxtCell ??= null;
  },
});
