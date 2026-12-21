// Gerado de `AvatarCollection/view/AvatarCollectionPropertyCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { AvatarCollectionUnitVo } from "../data/AvatarCollectionUnitVo";

export class AvatarCollectionPropertyCell extends Sprite {
  declare _bg: Bitmap;
  declare _nameTxt: FilterFrameText;
  declare _valueTxt: FilterFrameText;
  declare _index: number;

  constructor(param1: number) {
    param1 |= 0;
    super();
    $init(this);
    this._index = param1;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.avatarColl.propertyBg");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.propertyCell.nameTxt");
    var _loc2_: any[] = LanguageMgr.GetTranslation("avatarCollection.propertyNameTxt").split(",");
    this._nameTxt.text = _loc2_[this._index];
    if (this._nameTxt.text.length <= 6) {
      this._nameTxt.y = 2;
    }
    this._valueTxt = ComponentFactory.Instance.creatComponentByStylename("avatarColl.propertyCell.valueTxt");
    this._valueTxt.text = "0";
    this.addChild(this._bg);
    this.addChild(this._nameTxt);
    this.addChild(this._valueTxt);
  }

  refreshView(param1: AvatarCollectionUnitVo, param2: number): void {
    param2 |= 0;
    if (param2 == -1) {
      this._valueTxt.text = "";
      return;
    }
    if (param2 == 0) {
      this._valueTxt.text = "0";
      return;
    }
    var _loc3_: number = 0;
    switch (this._index) {
      case 0:
        _loc3_ = param1.Attack;
        break;
      case 1:
        _loc3_ = param1.Defence;
        break;
      case 2:
        _loc3_ = param1.Agility;
        break;
      case 3:
        _loc3_ = param1.Luck;
        break;
      case 4:
        _loc3_ = param1.Damage;
        break;
      case 5:
        _loc3_ = param1.Guard;
        break;
      case 6:
        _loc3_ = param1.Blood;
    }
    var _loc4_: number = param2 == 2 ? int(_loc3_ * 2) : int(_loc3_);
    this._valueTxt.text = _loc4_.toString();
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._nameTxt = null;
    this._valueTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AvatarCollectionPropertyCell, "AvatarCollection.view.AvatarCollectionPropertyCell", {
  implements: [Disposeable],
  fields(this: AvatarCollectionPropertyCell) {
    this._bg ??= null;
    this._nameTxt ??= null;
    this._valueTxt ??= null;
    this._index ??= 0;
  },
});
