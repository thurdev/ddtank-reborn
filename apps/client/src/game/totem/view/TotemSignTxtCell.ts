// Gerado de `totem/view/TotemSignTxtCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Component } from "../../com/pickgliss/ui/core/Component";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class TotemSignTxtCell extends Sprite {
  declare _iconComponent: Component;
  declare _icon: Bitmap;
  declare _txt: FilterFrameText;

  static readonly TOTEM_SIGN: number = 201084;

  constructor() {
    super();
    $init(this);
    this._icon = ComponentFactory.Instance.creatBitmap("asset.totem.totemSignIcon");
    this._iconComponent = ComponentFactory.Instance.creatCustomObject("totemSign.cellTipComponent");
    this._iconComponent.tipData = LanguageMgr.GetTranslation("ddt.totem.rightViewTotemSignTipMsg");
    this._iconComponent.addChild(this._icon);
    this.addChild(this._iconComponent);
    this._txt = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.totemSignTxtCelltotemTxt");
    this.addChild(this._txt);
  }

  updateData(): void {
    var _loc1_: number = PlayerManager.Instance.Self.getBag(BagInfo.PROPBAG).getItemCountByTemplateId(TotemSignTxtCell.TOTEM_SIGN, true);
    this._txt.text = _loc1_ + "";
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    ObjectUtils.disposeAllChildren(this._iconComponent);
    ObjectUtils.disposeObject(this._iconComponent);
    this._iconComponent = null;
    ObjectUtils.disposeObject(this._txt);
    this._txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemSignTxtCell, "totem.view.TotemSignTxtCell", {
  implements: [Disposeable],
  fields(this: TotemSignTxtCell) {
    this._iconComponent ??= null;
    this._icon ??= null;
    this._txt ??= null;
  },
});
