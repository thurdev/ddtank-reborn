// Gerado de `latentEnergy/LatentEnergyLeftDragSprite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../ddt/interfaces/IAcceptDrag";
import { DragEffect } from "../bagAndInfo/cell/DragEffect";
import { DragManager } from "../ddt/manager/DragManager";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { BaglockedManager } from "../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../ddt/data/BagInfo";
import { LatentEnergyManager } from "./LatentEnergyManager";
import { LatentEnergyEvent } from "./LatentEnergyEvent";

export class LatentEnergyLeftDragSprite extends Sprite {
  constructor() {
    super();
    $init(this);
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: string = null;
    DragManager.acceptDrag(this, DragEffect.NONE);
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_.BagType == BagInfo.EQUIPBAG) {
      _loc3_ = LatentEnergyManager.EQUIP_MOVE;
    }
    else {
      _loc3_ = LatentEnergyManager.ITEM_MOVE;
    }
    var _loc4_: LatentEnergyEvent = new LatentEnergyEvent(_loc3_);
    _loc4_.info = _loc2_;
    _loc4_.moveType = 1;
    LatentEnergyManager.instance.dispatchEvent(_loc4_);
  }

}
$class(LatentEnergyLeftDragSprite, "latentEnergy.LatentEnergyLeftDragSprite", {
  implements: [IAcceptDrag],
});
