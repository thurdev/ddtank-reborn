// Gerado de `store/fineStore/view/GhostStoneCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { StoneCell } from "../../StoneCell";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { EquipGhostManager } from "../../equipGhost/EquipGhostManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { DragManager } from "../../../ddt/manager/DragManager";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import type { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";

export class GhostStoneCell extends StoneCell {
  constructor(param1: any[], param2: number) {
    param2 |= 0;
    super(param1, param2);
  }

  dragDrop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_.BagType == 12 && this.info != null) {
      return;
    }
    if (_loc2_ && param1.action != "split") {
      param1.action = "none";
      if (this._types.indexOf(_loc2_.Property1) == -1) {
        return;
      }
      if (_loc2_.CategoryID == 11) {
        if (_loc2_.Property1 == "117") {
          EquipGhostManager.getInstance().chooseLuckyMaterial(_loc2_);
        }
        else if (_loc2_.Property1 == "118") {
          EquipGhostManager.getInstance().chooseStoneMaterial(_loc2_);
        }
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, 12, this.index, _loc2_.Count, true);
        DragManager.acceptDrag(this);
      }
    }
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (!this.DoubleClickEnabled) {
      return;
    }
    if (this.info == null) {
      return;
    }
    if (($as(param1.currentTarget, BagCell)).info != null) {
      SocketManager.Instance.out.sendMoveGoods(12, this.index, this.itemBagType, -1);
      if (this.info.Property1 == "117") {
        EquipGhostManager.getInstance().chooseLuckyMaterial(null);
      }
      else if (this.info.Property1 == "118") {
        EquipGhostManager.getInstance().chooseStoneMaterial(null);
      }
      if (!this.mouseSilenced) {
        SoundManager.instance.play("008");
      }
    }
  }

}
$class(GhostStoneCell, "store.fineStore.view.GhostStoneCell");
