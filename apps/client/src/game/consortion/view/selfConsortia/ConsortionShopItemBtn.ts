// Gerado de `consortion/view/selfConsortia/ConsortionShopItemBtn.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";

export class ConsortionShopItemBtn extends Sprite {
  declare _bg: Bitmap;
  declare _day: FilterFrameText;
  declare _pay: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
  }

  initView(): void {
    this.buttonMode = true;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.consortion.shopItem.btn");
    this._day = ComponentFactory.Instance.creatComponentByStylename("consortion.shopItemBtn.day");
    this._pay = ComponentFactory.Instance.creatComponentByStylename("consortion.shopItemBtn.Pay");
    this.addChild(this._bg);
    this.addChild(this._day);
    this.addChild(this._pay);
  }

  setValue(param1: string, param2: string): void {
    this._day.text = param1;
    this._pay.text = param2;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._bg = null;
    this._day = null;
    this._pay = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionShopItemBtn, "consortion.view.selfConsortia.ConsortionShopItemBtn", {
  implements: [Disposeable],
  fields(this: ConsortionShopItemBtn) {
    this._bg ??= null;
    this._day ??= null;
    this._pay ??= null;
  },
});
