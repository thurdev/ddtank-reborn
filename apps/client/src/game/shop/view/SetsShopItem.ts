// Gerado de `shop/view/SetsShopItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { ShopCartItem } from "./ShopCartItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";

export class SetsShopItem extends ShopCartItem {
  declare _checkBox: SelectedCheckButton;

  constructor() {
    super();
    this._checkBox = ComponentFactory.Instance.creatComponentByStylename("SetsShopItemCheckBox");
    this._checkBox.addEventListener(Event.SELECT, $m(this, "__selectedChanged"));
    this.addChildAt(this._checkBox, this.getChildIndex(this._bg) + 1);
    this._closeBtn.visible = false;
  }

  removeEvent(): void {
    super.removeEvent();
    this._checkBox.removeEventListener(Event.CHANGE, $m(this, "__selectedChanged"));
  }

  __selectedChanged(param1: Event): void {
    this.dispatchEvent(new Event(Event.SELECT));
  }

  drawBackground(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.shop.SetsCartItemBg");
    this.addChild(this._bg);
  }

  drawCellField(): void {
    super.drawCellField();
    PositionUtils.setPos(this._cell, "shop.SetsShopCellPoint");
  }

  drawNameField(): void {
    this._itemName = ComponentFactory.Instance.creatComponentByStylename("shop.SetsShopItemName");
    this.addChild(this._itemName);
  }

  get selected(): boolean {
    return this._checkBox.selected;
  }

  set selected(param1: boolean) {
    this._checkBox.selected = param1;
  }

}
$class(SetsShopItem, "shop.view.SetsShopItem", {
  fields(this: SetsShopItem) {
    this._checkBox ??= null;
  },
  describe: "a:selected:Boolean:readwrite",
});
