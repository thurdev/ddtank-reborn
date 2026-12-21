// Gerado de `store/fineStore/view/pageBringUp/FineBringUpLeftDragSprite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../../../../ddt/interfaces/IAcceptDrag";
import { DragEffect } from "../../../../bagAndInfo/cell/DragEffect";
import { DragManager } from "../../../../ddt/manager/DragManager";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../../ddt/data/goods/InventoryItemInfo";
import { LatentEnergyManager } from "../../../../latentEnergy/LatentEnergyManager";
import { LatentEnergyEvent } from "../../../../latentEnergy/LatentEnergyEvent";
import { FineBringUpController } from "../../../FineBringUpController";

export class FineBringUpLeftDragSprite extends Sprite {
  constructor() {
    super();
    $init(this);
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: string = null;
    DragManager.acceptDrag(this, DragEffect.NONE);
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc3_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    _loc2_ = LatentEnergyManager.EQUIP_MOVE;
    var _loc4_: LatentEnergyEvent = new LatentEnergyEvent(_loc2_);
    _loc4_.info = _loc3_;
    _loc4_.moveType = 1;
    FineBringUpController.getInstance().dispatchEvent(_loc4_);
  }

}
$class(FineBringUpLeftDragSprite, "store.fineStore.view.pageBringUp.FineBringUpLeftDragSprite", {
  implements: [IAcceptDrag],
});
