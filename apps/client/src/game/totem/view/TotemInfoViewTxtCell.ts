// Gerado de `totem/view/TotemInfoViewTxtCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { TotemManager } from "../TotemManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TotemAddInfo } from "../data/TotemAddInfo";

export class TotemInfoViewTxtCell extends Sprite {
  declare _nameTxt: FilterFrameText;
  declare _valueTxt: FilterFrameText;
  declare _txtArray: any[];
  declare _bg: Bitmap;

  constructor() {
    super();
    $init(this);
    this._bg = ComponentFactory.Instance.creatBitmap("asset.totem.infoView.txtCellBg");
    this._nameTxt = ComponentFactory.Instance.creatComponentByStylename("totem.infoView.propertyName.txt");
    this._valueTxt = ComponentFactory.Instance.creatComponentByStylename("totem.infoView.propertyValue.txt");
    var _loc1_: string = LanguageMgr.GetTranslation("ddt.totem.sevenProperty");
    this._txtArray = _loc1_.split(",");
    this.addChild(this._bg);
    this.addChild(this._nameTxt);
    this.addChild(this._valueTxt);
  }

  show(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this._nameTxt.text = this._txtArray[param1 - 1];
    if (this._nameTxt.numLines == 1) {
      this._nameTxt.y = 2;
    }
    var _loc3_: TotemAddInfo = TotemManager.instance.getAddInfo(param2);
    switch (param1) {
      case 1:
        this._valueTxt.text = _loc3_.Attack.toString();
        break;
      case 2:
        this._valueTxt.text = _loc3_.Defence.toString();
        break;
      case 3:
        this._valueTxt.text = _loc3_.Agility.toString();
        break;
      case 4:
        this._valueTxt.text = _loc3_.Luck.toString();
        break;
      case 5:
        this._valueTxt.text = _loc3_.Blood.toString();
        break;
      case 6:
        this._valueTxt.text = _loc3_.Damage.toString();
        break;
      case 7:
        this._valueTxt.text = _loc3_.Guard.toString();
    }
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._nameTxt = null;
    this._valueTxt = null;
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemInfoViewTxtCell, "totem.view.TotemInfoViewTxtCell", {
  implements: [Disposeable],
  fields(this: TotemInfoViewTxtCell) {
    this._nameTxt ??= null;
    this._valueTxt ??= null;
    this._txtArray ??= null;
    this._bg ??= null;
  },
});
