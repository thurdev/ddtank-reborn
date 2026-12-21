// Gerado de `store/fineStore/view/pageBringUp/FineBringUpRightDragSprite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../../../../ddt/interfaces/IAcceptDrag";
import { DragEffect } from "../../../../bagAndInfo/cell/DragEffect";
import { DragManager } from "../../../../ddt/manager/DragManager";
import { InventoryItemInfo } from "../../../../ddt/data/goods/InventoryItemInfo";
import { LatentEnergyManager } from "../../../../latentEnergy/LatentEnergyManager";
import { LatentEnergyEvent } from "../../../../latentEnergy/LatentEnergyEvent";
import { FineBringUpController } from "../../../FineBringUpController";

export class FineBringUpRightDragSprite extends Sprite {
  constructor() {
    super();
    $init(this);
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: string = null;
    DragManager.acceptDrag(this, DragEffect.NONE);
    var _loc3_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    _loc2_ = LatentEnergyManager.EQUIP_MOVE2;
    var _loc4_: LatentEnergyEvent = new LatentEnergyEvent(_loc2_);
    _loc4_.info = _loc3_;
    _loc4_.moveType = 2;
    FineBringUpController.getInstance().dispatchEvent(_loc4_);
  }

}
$class(FineBringUpRightDragSprite, "store.fineStore.view.pageBringUp.FineBringUpRightDragSprite", {
  implements: [IAcceptDrag],
});
