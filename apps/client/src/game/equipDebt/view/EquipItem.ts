// Gerado de `equipDebt/view/EquipItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { EquipCell } from "./EquipCell";
import type { TextField } from "@ddt/flash/text/TextField";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class EquipItem extends Sprite {
  declare _bg: Bitmap;
  declare _cell: EquipCell;
  declare _nameText: TextField;

  constructor() {
    super();
    $init(this);
    this.setViewOne();
  }

  setViewOne(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.shop.CartItem");
    this._cell = ComponentFactory.Instance.creatCustomObject("equipDebt.view.EquipCell");
    this._nameText = ComponentFactory.Instance.creatComponentByStylename("equipDebt.view._nameText");
    this.addChild(this._bg);
    this.addChild(this._cell);
    this.addChild(this._nameText);
  }

  set info(param1: InventoryItemInfo) {
    this._cell.info = param1;
    this._nameText.text = param1.Name;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._cell.dispose();
    this._bg = null;
    this._cell = null;
    this._nameText = null;
  }

}
$class(EquipItem, "equipDebt.view.EquipItem", {
  implements: [Disposeable],
  fields(this: EquipItem) {
    this._bg ??= null;
    this._cell ??= null;
    this._nameText ??= null;
  },
  describe: "a:info:ddt.data.goods::InventoryItemInfo:writeonly",
});
