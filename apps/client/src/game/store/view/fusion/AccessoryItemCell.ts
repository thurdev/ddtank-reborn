// Gerado de `store/view/fusion/AccessoryItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { StoreCell } from "../../StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { DragManager } from "../../../ddt/manager/DragManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class AccessoryItemCell extends StoreCell {
  constructor(param1: number) {
    param1 |= 0;
    var _loc2_: Sprite = new Sprite();
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.FusionCellBG");
    _loc2_.addChild(_loc3_);
    super(_loc2_, param1);
  }

  dragDrop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_.BagType == BagInfo.STOREBAG && this.info != null) {
      return;
    }
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryItemCell.overdue"));
      }
      else if (_loc2_.FusionType == 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryItemCell.fusion"));
      }
      else {
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, this.index, 1);
        param1.action = DragEffect.NONE;
        DragManager.acceptDrag(this);
      }
    }
  }

}
$class(AccessoryItemCell, "store.view.fusion.AccessoryItemCell");
