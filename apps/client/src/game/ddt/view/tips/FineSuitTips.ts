// Gerado de `ddt/view/tips/FineSuitTips.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { BaseTip } from "../../../com/pickgliss/ui/tip/BaseTip";
import { FineSuitTipsItem } from "./FineSuitTipsItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { FineSuitManager } from "../../manager/FineSuitManager";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Image } from "../../../com/pickgliss/ui/image/Image";
import type { FineSuitVo } from "../../data/store/FineSuitVo";

export class FineSuitTips extends BaseTip {
  declare _title: FilterFrameText;
  declare suitType: any[];
  declare _itemList: FineSuitTipsItem[];
  declare _textList: FilterFrameText[];
  declare _line1: Image;
  declare _line2: Image;

  constructor() {
    super();
  }

  init(): void {
    this.tipbackgound = ComponentFactory.Instance.creat("core.GoodsTipBg");
  }

  addChildren(): void {
    var _loc1_: FineSuitTipsItem = null;
    var _loc2_: FilterFrameText = null;
    super.addChildren();
    ObjectUtils.copyPropertyByRectangle(this._tipbackgound, ComponentFactory.Instance.creatCustomObject("ddtstore.tips.bgRect"));
    this._title = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.title");
    this._title.text = LanguageMgr.GetTranslation("storeFine.tips.titleText");
    this.addChild(this._title);
    this._line1 = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.line");
    this.addChild(this._line1);
    this._line2 = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.line");
    this.addChild(this._line2);
    this._itemList = [];
    this._textList = [];
    var _loc3_: number = 0;
    while (_loc3_ < 12) {
      if (_loc3_ < 5) {
        _loc1_ = new FineSuitTipsItem();
        this._itemList.push(_loc1_);
        this.addChild(_loc1_);
      }
      else {
        _loc2_ = ComponentFactory.Instance.creatComponentByStylename("fineSuit.tips.itemUnfold");
        this._textList.push(_loc2_);
        this.addChild(_loc2_);
      }
      _loc3_++;
    }
  }

  set tipData(param1: any) {
    if (this._tipData == param1) {
      return;
    }
    this._tipData = param1;
    this.updateTipsView();
  }

  updateTipsView(): void {
    var _loc1_: number = 0;
    var _loc2_: FineSuitTipsItem = null;
    var _loc7_: number = 0;
    _loc1_ = 0;
    _loc2_ = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: FilterFrameText = null;
    var _loc6_: FineSuitVo = FineSuitManager.Instance.getSuitVoByExp(int(this._tipData));
    _loc7_ = _loc6_.type == 0 ? int(int(1)) : int(int(_loc6_.type));
    var _loc8_: number = _loc6_.level;
    if (_loc8_ > 14) {
      _loc8_ = _loc8_ == 0 ? int(int(0)) : (_loc8_ % 14 == 0 ? int(int(14)) : int(int(_loc8_ % 14)));
    }
    _loc1_ = 43;
    this._tipbackgound.width = 100;
    _loc3_ = 0;
    while (_loc3_ < 5) {
      _loc2_ = this._itemList[_loc3_];
      _loc2_.titleText = LanguageMgr.GetTranslation("storeFine.tips.itemText", this.suitType[_loc3_]);
      _loc2_.text = FineSuitManager.Instance.getTipsPropertyInfoListToString(_loc3_ + 1, "all");
      _loc2_.type = _loc3_ + 1;
      _loc2_.complete = _loc3_ + 1 < _loc7_ || _loc3_ == 4 && _loc6_.level == 70;
      _loc2_.y = _loc1_;
      _loc1_ = int(_loc1_ + _loc2_.height);
      this.setBackgoundWidth(_loc2_.width);
      if (_loc3_ + 1 == _loc7_) {
        this._line1.y = _loc1_;
        _loc1_ += 10;
        _loc4_ = 0;
        while (_loc4_ < 7) {
          _loc5_ = this._textList[_loc4_];
          _loc5_.text = this.getItmeContent(_loc4_ + 1, _loc7_);
          _loc5_.setFrame(_loc8_ >= (_loc4_ + 1) * 2 ? int(int(1)) : int(int(2)));
          _loc5_.y = _loc1_;
          _loc1_ = int(_loc1_ + _loc5_.height);
          this.setBackgoundWidth(_loc5_.width);
          _loc4_++;
        }
        this._line2.y = _loc1_ + 10;
        _loc1_ += 20;
      }
      _loc3_++;
    }
    this._tipbackgound.height = _loc1_;
  }

  getItmeContent(param1: number, param2: number): string {
    param1 |= 0; param2 |= 0;
    var _loc3_: string = (param1 * 2).toString();
    return "[" + this.suitType[param2 - 1] + "]" + "(" + _loc3_ + "/14) " + FineSuitManager.Instance.getTipsPropertyInfoListToString(param2, _loc3_);
  }

  setBackgoundWidth(param1: number): void {
    param1 |= 0;
    if (param1 + 20 > this._tipbackgound.width) {
      this._tipbackgound.width = param1 + 20;
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._itemList = null;
    this._textList = null;
    super.dispose();
  }

  get tipData(): any { return super.tipData; }
}
$class(FineSuitTips, "ddt.view.tips.FineSuitTips", {
  fields(this: FineSuitTips) {
    this._title ??= null;
    this.suitType ??= null;
    this._itemList ??= null;
    this._textList ??= null;
    this._line1 ??= null;
    this._line2 ??= null;
    this.suitType = LanguageMgr.GetTranslation("storeFine.suit.type").split(",");
  },
  describe: "a:tipData:Object:writeonly",
});
