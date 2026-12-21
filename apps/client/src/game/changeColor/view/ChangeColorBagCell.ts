// Gerado de `changeColor/view/ChangeColorBagCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is } from "@ddt/flash/as3";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { DragManager } from "../../ddt/manager/DragManager";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class ChangeColorBagCell extends BagCell {
  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: Sprite = null) {
    param1 |= 0;
    super(param1, param2, param3, param4);
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: InventoryItemInfo = null;
    if ($is(param1.data, InventoryItemInfo)) {
      _loc2_ = $as(param1.data, InventoryItemInfo);
      if (this.locked) {
        if (_loc2_ == this.info) {
          this.locked = false;
          DragManager.acceptDrag(this);
        }
        else {
          DragManager.acceptDrag(this, DragEffect.NONE);
        }
      }
      else {
        param1.action = DragEffect.NONE;
        DragManager.acceptDrag(this);
      }
    }
  }

}
$class(ChangeColorBagCell, "changeColor.view.ChangeColorBagCell");
