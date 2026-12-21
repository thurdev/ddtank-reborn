// Gerado de `store/view/embed/EmbedItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { StoreCell } from "../../StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { StoreEmbedEvent } from "../../../ddt/events/StoreEmbedEvent";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { DragManager } from "../../../ddt/manager/DragManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class EmbedItemCell extends StoreCell {
  constructor(param1: number) {
    param1 |= 0;
    var _loc2_: Sprite = new Sprite();
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.EquipCellBG");
    _loc2_.addChild(_loc3_);
    super(_loc2_, param1);
  }

  dragDrop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() < 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
        return;
      }
      if (_loc2_.CanEquip) {
        this.dispatchEvent(new StoreEmbedEvent(StoreEmbedEvent.ItemChang));
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, this.index, 1);
        param1.action = DragEffect.NONE;
        DragManager.acceptDrag(this);
      }
    }
  }

  dispose(): void {
    super.dispose();
  }

}
$class(EmbedItemCell, "store.view.embed.EmbedItemCell");
