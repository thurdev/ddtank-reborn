// Gerado de `auctionHouse/view/AuctionDragInArea.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../../ddt/interfaces/IAcceptDrag";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { DragManager } from "../../ddt/manager/DragManager";
import type { AuctionCellView } from "./AuctionCellView";

export class AuctionDragInArea extends Sprite {
  declare _cells: AuctionCellView[];

  constructor(param1: AuctionCellView[]) {
    super();
    $init(this);
    this._cells = param1;
    this.graphics.beginFill(0, 0);
    this.graphics.drawRect(-100, -10, 1000, 370);
    this.graphics.endFill();
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() <= 0) {
        MessageTipManager.getInstance().show(_loc2_.getRemainDate().toString());
        DragManager.acceptDrag(this);
      }
      else if (param1.target == null) {
        DragManager.acceptDrag(this);
      }
    }
  }

}
$class(AuctionDragInArea, "auctionHouse.view.AuctionDragInArea", {
  implements: [IAcceptDrag],
  fields(this: AuctionDragInArea) {
    this._cells ??= null;
  },
});
