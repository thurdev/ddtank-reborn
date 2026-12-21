// Gerado de `equipretrieve/view/RetrieveDragInArea.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../../ddt/interfaces/IAcceptDrag";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../../ddt/data/BagInfo";
import { DragManager } from "../../ddt/manager/DragManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import type { StoreCell } from "../../store/StoreCell";

export class RetrieveDragInArea extends Sprite {
  declare _cells: StoreCell[];

  static readonly RECTWIDTH: number = 424;
  static readonly RECTHEIGHT: number = 440;

  constructor(param1: StoreCell[]) {
    super();
    $init(this);
    this._cells = param1;
    this.init();
  }

  init(): void {
    this.graphics.beginFill(255, 0);
    this.graphics.drawRect(0, 0, RetrieveDragInArea.RECTWIDTH, RetrieveDragInArea.RECTHEIGHT);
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
    if (_loc2_.BagType == BagInfo.STOREBAG) {
      param1.action = DragEffect.NONE;
      DragManager.acceptDrag(this);
      return;
    }
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() <= 0) {
        DragManager.acceptDrag(this);
      }
      else {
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
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.type"));
          }
          DragManager.acceptDrag(this);
        }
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
$class(RetrieveDragInArea, "equipretrieve.view.RetrieveDragInArea", {
  implements: [IAcceptDrag],
  fields(this: RetrieveDragInArea) {
    this._cells ??= null;
  },
});
