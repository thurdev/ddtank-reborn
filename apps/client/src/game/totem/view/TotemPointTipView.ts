// Gerado de `totem/view/TotemPointTipView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TotemDataVo } from "../data/TotemDataVo";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { TotemManager } from "../TotemManager";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { GlowFilter } from "@ddt/flash/filters/GlowFilter";

export class TotemPointTipView extends Sprite {
  declare _bg: Bitmap;
  declare _propertyNameTxt: FilterFrameText;
  declare _propertyValueTxt: FilterFrameText;
  declare _propertyValueList: any[];
  declare _possibleValeList: any[];
  declare _propertyValueTextFormatList: TextFormat[];
  declare _propertyValueGlowFilterList: GlowFilter[];
  declare _possibleValueTxtColorList: any[];
  declare _honorExpSprite: Sprite;
  declare _honorTxt: FilterFrameText;
  declare _expTxt: FilterFrameText;
  declare _lvAddPropertyTxtSprite: Sprite;
  declare _lvAddPropertyTxtList: FilterFrameText[];
  declare _bg2: Bitmap;
  declare _statusNameTxt: FilterFrameText;
  declare _statusValueTxt: FilterFrameText;
  declare _currentPropertyTxt: FilterFrameText;
  declare _statusValueList: any[];

  constructor() {
    super();
    $init(this);
    this.mouseChildren = false;
    this.mouseEnabled = false;
    this.initData();
    this.initView();
  }

  initData(): void {
    this._propertyValueTextFormatList = [];
    this._propertyValueGlowFilterList = [];
    var _loc1_: number = 1;
    while (_loc1_ <= 7) {
      this._propertyValueTextFormatList.push(ComponentFactory.Instance.model.getSet("totem.totemWindow.propertyName" + _loc1_ + ".tf"));
      this._propertyValueGlowFilterList.push(ComponentFactory.Instance.model.getSet("totem.totemWindow.propertyName" + _loc1_ + ".gf"));
      _loc1_++;
    }
    this._propertyValueList = LanguageMgr.GetTranslation("ddt.totem.sevenProperty").split(",");
    this._possibleValeList = LanguageMgr.GetTranslation("ddt.totem.totemPointTip.possibleValueTxt").split(",");
    this._statusValueList = LanguageMgr.GetTranslation("ddt.totem.totemPointTip.statusValueTxt").split(",");
  }

  initView(): void {
    var _loc1_: FilterFrameText = null;
    var _loc2_: number = 0;
    _loc1_ = null;
    _loc2_ = 0;
    _loc1_ = null;
    _loc2_ = 0;
    _loc1_ = null;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.totem.leftView.tipBg");
    this._propertyNameTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemPointTip.propertyNameTxt");
    this._propertyNameTxt.text = LanguageMgr.GetTranslation("ddt.totem.totemPointTip.propertyNameTxt");
    this._propertyValueTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemPointTip.propertyValueTxt");
    this._honorExpSprite = ComponentFactory.Instance.creatCustomObject("totem.totemPointTip.honorExpSprite");
    this._honorTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemPointTip.honor");
    this._expTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemPointTip.exp");
    this._honorExpSprite.addChild(this._honorTxt);
    this._honorExpSprite.addChild(this._expTxt);
    this._lvAddPropertyTxtSprite = ComponentFactory.Instance.creatCustomObject("totem.totemPointTip.lvAddPropertySprite");
    this._lvAddPropertyTxtList = [];
    _loc2_ = 0;
    while (_loc2_ < 10) {
      _loc1_ = ComponentFactory.Instance.creatComponentByStylename("totem.totemPointTip.lvAddProperty");
      _loc1_.x = _loc2_ % 2 * 100;
      _loc1_.y = int(_loc2_ / 2) * 18;
      this._lvAddPropertyTxtSprite.addChild(_loc1_);
      this._lvAddPropertyTxtList.push(_loc1_);
      _loc2_++;
    }
    this._bg2 = ComponentFactory.Instance.creatBitmap("asset.totem.leftView.tipBg2");
    this._statusNameTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemPointTip.statusNameTxt");
    this._statusNameTxt.text = LanguageMgr.GetTranslation("ddt.totem.totemPointTip.statusNameTxt");
    this._statusValueTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemPointTip.statusValueTxt");
    this._currentPropertyTxt = ComponentFactory.Instance.creatComponentByStylename("totem.totemPointTip.currentPropertyTxt");
    this._currentPropertyTxt.text = LanguageMgr.GetTranslation("ddt.totem.totemPointTip.currentPropertyTxt");
    this.addChild(this._bg);
    this.addChild(this._bg2);
    this.addChild(this._propertyNameTxt);
    this.addChild(this._propertyValueTxt);
    this.addChild(this._statusNameTxt);
    this.addChild(this._statusValueTxt);
    this.addChild(this._honorExpSprite);
    this.addChild(this._lvAddPropertyTxtSprite);
    this.addChild(this._currentPropertyTxt);
  }

  show(param1: TotemDataVo, param2: boolean, param3: boolean): void {
    var _loc4_: number = 0;
    var _loc5_: TotemDataVo = null;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: string = null;
    var _loc9_: number = 0;
    if (param2) {
      this.showStatus1();
    }
    else {
      this.showStatus2();
    }
    var _loc10_: number = param1.Location - 1;
    var _loc11_: number = this.getValueByIndex(_loc10_, param1);
    this._propertyValueTxt.text = this._propertyValueList[_loc10_] + "+" + _loc11_;
    this._propertyValueTxt.setTextFormat(this._propertyValueTextFormatList[_loc10_]);
    this._propertyValueTxt.filters = [this._propertyValueGlowFilterList[_loc10_]];
    if (param2) {
      _loc4_ = param1.Random;
      if (_loc4_ >= 100) {
        _loc10_ = 0;
      }
      else if (_loc4_ >= 80 && _loc4_ < 100) {
        _loc10_ = 1;
      }
      else if (_loc4_ >= 40 && _loc4_ < 80) {
        _loc10_ = 2;
      }
      else if (_loc4_ >= 20 && _loc4_ < 40) {
        _loc10_ = 3;
      }
      else {
        _loc10_ = 4;
      }
      this._honorTxt.text = LanguageMgr.GetTranslation("ddt.totem.totemPointTip.honorTxt", param1.ConsumeHonor);
      this._expTxt.text = LanguageMgr.GetTranslation("ddt.totem.totemPointTip.expTxt", param1.ConsumeExp);
      if (PlayerManager.Instance.Self.myHonor < param1.ConsumeHonor) {
        this._honorTxt.setTextFormat(new TextFormat(null, null, 16711680));
      }
      if (TotemManager.instance.usableGP < param1.ConsumeExp) {
        this._expTxt.setTextFormat(new TextFormat(null, null, 16711680));
      }
    }
    else if (param3) {
      this._statusValueTxt.text = this._statusValueList[0];
      this._statusValueTxt.setTextFormat(new TextFormat(null, null, 15728384));
    }
    else {
      this._statusValueTxt.text = this._statusValueList[1];
      this._statusValueTxt.setTextFormat(new TextFormat(null, null, 9408399));
    }
    var _loc12_: number = param1.Page;
    var _loc13_: number = param1.Location;
    var _loc14_: any[] = TotemManager.instance.getSamePageLocationList(_loc12_, _loc13_);
    var _loc15_: number = _loc14_.length;
    var _loc16_: number = param1.Layers - 1;
    var _loc17_: number = param1.Layers;
    var _loc18_: number = 0;
    while (_loc18_ < _loc15_) {
      _loc5_ = $as(_loc14_[_loc18_], TotemDataVo);
      _loc6_ = (_loc12_ - 1) * 10 + _loc5_.Layers;
      _loc7_ = _loc5_.Location - 1;
      _loc8_ = this._propertyValueList[_loc7_];
      _loc9_ = this.getValueByIndex(_loc7_, _loc5_);
      this._lvAddPropertyTxtList[_loc18_].text = LanguageMgr.GetTranslation("ddt.totem.totemPointTip.lvAddPropertyTxt", _loc6_, _loc8_, _loc9_);
      this._lvAddPropertyTxtList[_loc18_].setTextFormat(this._propertyValueTextFormatList[_loc10_]);
      if (param3 && _loc5_.Layers <= _loc17_ || !param3 && _loc5_.Layers <= _loc16_) {
        this._lvAddPropertyTxtList[_loc18_].setTextFormat(new TextFormat(null, null, null, false));
        this._lvAddPropertyTxtList[_loc18_].filters = [this._propertyValueGlowFilterList[_loc10_]];
      }
      else {
        this._lvAddPropertyTxtList[_loc18_].setTextFormat(new TextFormat(null, null, 11842740, false));
      }
      _loc18_++;
    }
    if (param2) {
      PositionUtils.setPos(this._lvAddPropertyTxtSprite, "totem.totemPointTip.lvAddPropertySpritePos1");
    }
    else {
      PositionUtils.setPos(this._lvAddPropertyTxtSprite, "totem.totemPointTip.lvAddPropertySpritePos2");
    }
  }

  showStatus1(): void {
    this._bg.visible = true;
    this._bg2.visible = false;
    this._propertyNameTxt.visible = true;
    this._propertyValueTxt.visible = true;
    this._statusNameTxt.visible = false;
    this._statusValueTxt.visible = false;
    this._honorExpSprite.visible = true;
    this._lvAddPropertyTxtSprite.visible = true;
    this._currentPropertyTxt.visible = false;
  }

  showStatus2(): void {
    this._bg.visible = false;
    this._bg2.visible = true;
    this._propertyNameTxt.visible = true;
    this._propertyValueTxt.visible = true;
    this._statusNameTxt.visible = true;
    this._statusValueTxt.visible = true;
    this._honorExpSprite.visible = false;
    this._lvAddPropertyTxtSprite.visible = true;
    this._currentPropertyTxt.visible = true;
  }

  getValueByIndex(param1: number, param2: TotemDataVo): number {
    param1 |= 0;
    var _loc3_: number = 0;
    switch (param1) {
      case 0:
        _loc3_ = param2.AddAttack;
        break;
      case 1:
        _loc3_ = param2.AddDefence;
        break;
      case 2:
        _loc3_ = param2.AddAgility;
        break;
      case 3:
        _loc3_ = param2.AddLuck;
        break;
      case 4:
        _loc3_ = param2.AddBlood;
        break;
      case 5:
        _loc3_ = param2.AddDamage;
        break;
      case 6:
        _loc3_ = param2.AddGuard;
        break;
      default:
        _loc3_ = 0;
    }
    return _loc3_;
  }

  dispose(): void {
    var _loc1_: FilterFrameText = null;
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._propertyNameTxt = null;
    this._propertyValueTxt = null;
    this._propertyValueList = null;
    this._possibleValeList = null;
    this._propertyValueTextFormatList = null;
    this._propertyValueGlowFilterList = null;
    ObjectUtils.disposeObject(this._honorTxt);
    this._honorTxt = null;
    ObjectUtils.disposeObject(this._expTxt);
    this._expTxt = null;
    this._honorExpSprite = null;
    for (_loc1_ of $each(this._lvAddPropertyTxtList)) {
      ObjectUtils.disposeObject(_loc1_);
    }
    this._lvAddPropertyTxtList = null;
    this._lvAddPropertyTxtSprite = null;
    this._bg2 = null;
    this._statusNameTxt = null;
    this._statusValueTxt = null;
    this._currentPropertyTxt = null;
    this._statusValueList = null;
    this._possibleValueTxtColorList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemPointTipView, "totem.view.TotemPointTipView", {
  implements: [Disposeable],
  fields(this: TotemPointTipView) {
    this._bg ??= null;
    this._propertyNameTxt ??= null;
    this._propertyValueTxt ??= null;
    this._propertyValueList ??= null;
    this._possibleValeList ??= null;
    this._propertyValueTextFormatList ??= null;
    this._propertyValueGlowFilterList ??= null;
    this._possibleValueTxtColorList ??= null;
    this._honorExpSprite ??= null;
    this._honorTxt ??= null;
    this._expTxt ??= null;
    this._lvAddPropertyTxtSprite ??= null;
    this._lvAddPropertyTxtList ??= null;
    this._bg2 ??= null;
    this._statusNameTxt ??= null;
    this._statusValueTxt ??= null;
    this._currentPropertyTxt ??= null;
    this._statusValueList ??= null;
    this._possibleValueTxtColorList = [16752450, 9634815, 35314, 9035310, 16727331];
  },
});
