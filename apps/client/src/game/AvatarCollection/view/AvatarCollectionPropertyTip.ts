// Gerado de `AvatarCollection/view/AvatarCollectionPropertyTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { AvatarCollectionUnitVo } from "../data/AvatarCollectionUnitVo";

export class AvatarCollectionPropertyTip extends Sprite {
  declare _bg: ScaleBitmapImage;
  declare _line: ScaleBitmapImage;
  declare _titleTxt: FilterFrameText;
  declare _valueTxtList: FilterFrameText[];
  declare _titleStrList: any[];

  constructor() {
    var _loc2_: number = 0;
    var _loc3_: FilterFrameText = null;
    var _loc4_: FilterFrameText = null;
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatComponentByStylename("core.GoodsTipBg");
    this._bg.width = 178;
    this._bg.height = 205;
    this.addChild(this._bg);
    this._line = ComponentFactory.Instance.creatComponentByStylename("HRuleAsset");
    this._line.width = 168;
    this._line.x = 4;
    this._line.y = 36;
    this.addChild(this._line);
    this._titleStrList = LanguageMgr.GetTranslation("avatarCollection.propertyTipTitleTxt").split(",");
    this._titleTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.propertyTip.titleTxt");
    this.addChild(this._titleTxt);
    this._valueTxtList = [];
    var _loc1_: any[] = LanguageMgr.GetTranslation("avatarCollection.propertyNameTxt").split(",");
    _loc2_ = 0;
    while (_loc2_ < 7) {
      _loc3_ = ComponentFactory.Instance.creatComponentByStylename("avatarColl.propertyTip.nameTxt");
      _loc3_.text = _loc1_[_loc2_] + "：";
      _loc3_.x = 15;
      _loc3_.y = _loc2_ * 20 + 46;
      this.addChild(_loc3_);
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("avatarColl.propertyTip.valueTxt");
      _loc4_.text = "0";
      _loc4_.x = 103;
      _loc4_.y = _loc2_ * 20 + 46;
      this.addChild(_loc4_);
      this._valueTxtList.push(_loc4_);
      _loc2_++;
    }
  }

  refreshView(param1: AvatarCollectionUnitVo, param2: number): void {
    param2 |= 0;
    this._valueTxtList[0].text = (param1.Attack * param2).toString();
    this._valueTxtList[1].text = (param1.Defence * param2).toString();
    this._valueTxtList[2].text = (param1.Agility * param2).toString();
    this._valueTxtList[3].text = (param1.Luck * param2).toString();
    this._valueTxtList[4].text = (param1.Damage * param2).toString();
    this._valueTxtList[5].text = (param1.Guard * param2).toString();
    this._valueTxtList[6].text = (param1.Blood * param2).toString();
    this._titleTxt.text = this._titleStrList[param2 - 1];
    if (this._bg) {
      this._bg.width = Math.max(this._titleTxt.width, this._valueTxtList[0].width, this._valueTxtList[1].width, this._valueTxtList[2].width, this._valueTxtList[3].width, this._valueTxtList[4].width, this._valueTxtList[5].width, this._valueTxtList[6].width) + 20;
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._line = null;
    this._titleTxt = null;
    this._valueTxtList = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionPropertyTip, "AvatarCollection.view.AvatarCollectionPropertyTip", {
  implements: [Disposeable],
  fields(this: AvatarCollectionPropertyTip) {
    this._bg ??= null;
    this._line ??= null;
    this._titleTxt ??= null;
    this._valueTxtList ??= null;
    this._titleStrList ??= null;
  },
});
