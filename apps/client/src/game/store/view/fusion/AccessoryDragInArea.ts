// Gerado de `store/view/fusion/AccessoryDragInArea.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { IAcceptDrag } from "../../../ddt/interfaces/IAcceptDrag";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { DragManager } from "../../../ddt/manager/DragManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";

export class AccessoryDragInArea extends Sprite {
  declare _cells: any[];

  constructor(param1: any[]) {
    super();
    $init(this);
    this._cells = param1;
    this.graphics.beginFill(255, 0);
    this.graphics.drawRect(-40, -40, 280, 230);
    this.graphics.endFill();
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: boolean = false;
    var _loc4_: boolean = false;
    var _loc5_: number = 0;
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
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
        DragManager.acceptDrag(this);
      }
      else {
        _loc3_ = false;
        _loc4_ = false;
        _loc5_ = 0;
        while (_loc5_ < this._cells.length) {
          if (this._cells[_loc5_].info == null) {
            _loc3_ = true;
            this._cells[_loc5_].dragDrop(param1);
            if (param1.target) {
              break;
            }
          }
          else if (this._cells[_loc5_].info == _loc2_) {
            _loc4_ = true;
          }
          _loc5_++;
        }
        if (param1.target == null) {
          if (!_loc4_) {
            if (_loc3_) {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.type"));
            }
            else {
              MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.more"));
            }
          }
          DragManager.acceptDrag(this);
        }
      }
    }
  }

}
$class(AccessoryDragInArea, "store.view.fusion.AccessoryDragInArea", {
  implements: [IAcceptDrag],
  fields(this: AccessoryDragInArea) {
    this._cells ??= null;
  },
});
