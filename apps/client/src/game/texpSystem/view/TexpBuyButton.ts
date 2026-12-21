// Gerado de `texpSystem/view/TexpBuyButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import { GoodTipInfo } from "../../ddt/view/tips/GoodTipInfo";
import { ItemManager } from "../../ddt/manager/ItemManager";

export class TexpBuyButton extends BaseButton {
  declare _itemID: number;

  constructor() {
    super();
  }

  setup(param1: number): void {
    param1 |= 0;
    this._itemID = param1;
    this.initTip();
  }

  initTip(): void {
    var _loc1_: GoodTipInfo = new GoodTipInfo();
    _loc1_.itemInfo = ItemManager.Instance.getTemplateById(this._itemID);
    _loc1_.isBalanceTip = false;
    _loc1_.typeIsSecond = false;
    this.tipData = _loc1_;
  }

  dispose(): void {
    super.dispose();
  }

}
$class(TexpBuyButton, "texpSystem.view.TexpBuyButton", {
  fields(this: TexpBuyButton) {
    this._itemID ??= 0;
  },
});
