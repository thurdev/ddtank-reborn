// Gerado de `latentEnergy/LatentEnergyTipItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";

export class LatentEnergyTipItem extends Sprite {
  declare _icon: Bitmap;
  declare _txt: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this._icon = ComponentFactory.Instance.creatBitmap("asset.latentEnergy.tipIcon");
    this.addChild(this._icon);
    this._txt = ComponentFactory.Instance.creatComponentByStylename("latentEnergy.tipItemTxt");
    this.addChild(this._txt);
  }

  setView(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: string = LanguageMgr.GetTranslation("ddt.latentEnergy.proListTxt").split(",")[param1];
    this._txt.text = LanguageMgr.GetTranslation("ddt.latentEnergy.tipItemTxt", _loc3_, param2.toString());
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._icon);
    this._icon = null;
    ObjectUtils.disposeObject(this._txt);
    this._txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LatentEnergyTipItem, "latentEnergy.LatentEnergyTipItem", {
  implements: [Disposeable],
  fields(this: LatentEnergyTipItem) {
    this._icon ??= null;
    this._txt ??= null;
  },
});
