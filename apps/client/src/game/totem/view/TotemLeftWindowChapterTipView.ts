// Gerado de `totem/view/TotemLeftWindowChapterTipView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TotemManager } from "../TotemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TotemAddInfo } from "../data/TotemAddInfo";

export class TotemLeftWindowChapterTipView extends Sprite {
  declare _bg: Bitmap;
  declare _titleTxt: FilterFrameText;
  declare _nameTxt: FilterFrameText;
  declare _valueTxtList: FilterFrameText[];
  declare _titleTxtList: any[];
  declare _numTxtList: any[];
  declare _propertyTxtList: any[];

  constructor() {
    super();
    $init(this);
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this._titleTxtList = LanguageMgr.GetTranslation("ddt.totem.totemChapterTip.titleListTxt").split(",");
    this._numTxtList = LanguageMgr.GetTranslation("ddt.totem.totemChapterTip.numListTxt").split(",");
    this._propertyTxtList = LanguageMgr.GetTranslation("ddt.totem.sevenProperty").split(",");
    this.initView();
  }

  initView(): void {
    var _loc1_: FilterFrameText = null;
    _loc1_ = null;
    _loc1_ = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.totem.chapterTip.bg");
    this._titleTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemChapterTip.titleTxt");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemChapterTip.nameTxt");
    this.addChild(this._bg);
    this.addChild(this._titleTxt);
    this.addChild(this._nameTxt);
    this._valueTxtList = [];
    var _loc2_: number = 0;
    while (_loc2_ < 7) {
      _loc1_ = ComponentFactory.Instance.creatComponentByStylename("totem.totemChapterTip.valueTxt");
      _loc1_.y += _loc2_ * 20;
      this.addChild(_loc1_);
      this._valueTxtList.push(_loc1_);
      _loc2_++;
    }
  }

  show(param1: number): void {
    param1 |= 0;
    var _loc2_: number = param1 - 1;
    this._titleTxt.text = LanguageMgr.GetTranslation("ddt.totem.totemChapterTip.titleTxt", this._numTxtList[_loc2_], this._titleTxtList[_loc2_]);
    this._nameTxt.text = LanguageMgr.GetTranslation("ddt.totem.totemChapterTip.nameTxt", this._numTxtList[_loc2_]);
    var _loc3_: TotemAddInfo = TotemManager.instance.getAddInfo(param1 * 70, (param1 - 1) * 70 + 1);
    var _loc4_: number = 0;
    while (_loc4_ < 7) {
      this._valueTxtList[_loc4_].text = this._propertyTxtList[_loc4_] + "+" + this.getAddValue(_loc4_ + 1, _loc3_);
      _loc4_++;
    }
  }

  getAddValue(param1: number, param2: TotemAddInfo): number {
    param1 |= 0;
    var _loc3_: number = 0;
    switch (param1) {
      case 1:
        _loc3_ = param2.Attack;
        break;
      case 2:
        _loc3_ = param2.Defence;
        break;
      case 3:
        _loc3_ = param2.Agility;
        break;
      case 4:
        _loc3_ = param2.Luck;
        break;
      case 5:
        _loc3_ = param2.Blood;
        break;
      case 6:
        _loc3_ = param2.Damage;
        break;
      case 7:
        _loc3_ = param2.Guard;
    }
    return _loc3_;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._titleTxt = null;
    this._nameTxt = null;
    this._valueTxtList = null;
    this._titleTxtList = null;
    this._numTxtList = null;
    this._propertyTxtList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemLeftWindowChapterTipView, "totem.view.TotemLeftWindowChapterTipView", {
  implements: [Disposeable],
  fields(this: TotemLeftWindowChapterTipView) {
    this._bg ??= null;
    this._titleTxt ??= null;
    this._nameTxt ??= null;
    this._valueTxtList ??= null;
    this._titleTxtList ??= null;
    this._numTxtList ??= null;
    this._propertyTxtList ??= null;
  },
});
