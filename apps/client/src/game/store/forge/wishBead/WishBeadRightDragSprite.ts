// Gerado de `store/forge/wishBead/WishBeadRightDragSprite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../../../ddt/interfaces/IAcceptDrag";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { DragManager } from "../../../ddt/manager/DragManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { WishBeadManager } from "./WishBeadManager";
import { WishBeadEvent } from "./WishBeadEvent";

export class WishBeadRightDragSprite extends Sprite {
  constructor() {
    super();
    $init(this);
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: string = null;
    DragManager.acceptDrag(this, DragEffect.NONE);
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_.BagType == BagInfo.EQUIPBAG) {
      _loc3_ = WishBeadManager.EQUIP_MOVE2;
    }
    else {
      _loc3_ = WishBeadManager.ITEM_MOVE2;
    }
    var _loc4_: WishBeadEvent = new WishBeadEvent(_loc3_);
    _loc4_.info = _loc2_;
    _loc4_.moveType = 2;
    WishBeadManager.instance.dispatchEvent(_loc4_);
  }

}
$class(WishBeadRightDragSprite, "store.forge.wishBead.WishBeadRightDragSprite", {
  implements: [IAcceptDrag],
});
