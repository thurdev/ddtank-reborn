// Gerado de `store/view/Compose/ComposeItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { DragManager } from "../../../ddt/manager/DragManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ComposeItemCell extends StoreCell {
  static readonly COMPOSE_TOP: number = 50;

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
    if (!_loc2_.CanCompose) {
      return;
    }
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
      }
      else {
        if (_loc2_.AgilityCompose == ComposeItemCell.COMPOSE_TOP && _loc2_.DefendCompose == ComposeItemCell.COMPOSE_TOP && _loc2_.AttackCompose == ComposeItemCell.COMPOSE_TOP && _loc2_.LuckCompose == ComposeItemCell.COMPOSE_TOP) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.ComposeItemCell.up"));
          return;
        }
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
$class(ComposeItemCell, "store.view.Compose.ComposeItemCell");
