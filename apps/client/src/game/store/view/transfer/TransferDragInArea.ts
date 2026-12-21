// Gerado de `store/view/transfer/TransferDragInArea.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../../../ddt/interfaces/IAcceptDrag";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { DragManager } from "../../../ddt/manager/DragManager";
import type { TransferItemCell } from "./TransferItemCell";

export class TransferDragInArea extends Sprite {
  declare _cells: TransferItemCell[];

  static readonly RECTWIDTH: number = 345;
  static readonly RECTHEIGHT: number = 360;

  constructor(param1: TransferItemCell[]) {
    super();
    $init(this);
    this._cells = param1;
    this.graphics.beginFill(255, 0);
    this.graphics.drawRect(0, 0, TransferDragInArea.RECTWIDTH, TransferDragInArea.RECTHEIGHT);
    this.graphics.endFill();
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: boolean = false;
    var _loc4_: number = 0;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      _loc3_ = false;
      _loc4_ = 0;
      while (_loc4_ < this._cells.length) {
        if (this._cells[_loc4_].info == null) {
          this._cells[_loc4_].dragDrop(param1);
          if (param1.target) {
            break;
          }
        }
        else if (this._cells[_loc4_].info == _loc2_) {
          _loc3_ = true;
        }
        _loc4_++;
      }
      if (param1.target == null) {
        if (!_loc3_) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.transfer.info"));
        }
        DragManager.acceptDrag(this);
      }
    }
  }

  dispose(): void {
    this._cells = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TransferDragInArea, "store.view.transfer.TransferDragInArea", {
  implements: [IAcceptDrag],
  fields(this: TransferDragInArea) {
    this._cells ??= null;
  },
});
