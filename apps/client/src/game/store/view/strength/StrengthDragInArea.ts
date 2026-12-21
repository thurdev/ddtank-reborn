// Gerado de `store/view/strength/StrengthDragInArea.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { StoreDragInArea } from "../../StoreDragInArea";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { DragManager } from "../../../ddt/manager/DragManager";
import { StoneType } from "../../../ddt/data/StoneType";

export class StrengthDragInArea extends StoreDragInArea {
  declare _hasStone: boolean;
  declare _hasItem: boolean;
  declare _stonePlace: number;
  declare _effect: DragEffect;

  constructor(param1: any[]) {
    super(param1);
  }

  dragDrop(param1: DragEffect): void {
    var _loc3_: number = 0;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    this._effect = param1;
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (_loc2_.getRemainDate() <= 0) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.AccessoryDragInArea.overdue"));
        DragManager.acceptDrag(this);
      }
      else {
        _loc3_ = 0;
        while (_loc3_ < 5) {
          if (_loc3_ == 0 || _loc3_ == 3 || _loc3_ == 4) {
            if (this._cells[_loc3_].itemInfo != null) {
              this._hasStone = true;
              this._stonePlace = _loc3_;
              break;
            }
          }
          _loc3_++;
        }
        if (this._cells[2].itemInfo != null) {
          this._hasItem = true;
        }
        if (_loc2_.CanEquip) {
          if (!this._hasStone) {
            this._cells[2].dragDrop(param1);
          }
          else if (_loc2_.RefineryLevel > 0 && this._cells[this._stonePlace].itemInfo.Property1 == "35" || _loc2_.RefineryLevel == 0 && this._cells[this._stonePlace].itemInfo.Property1 == StoneType.STRENGTH) {
            this._cells[2].dragDrop(param1);
            this.reset();
          }
          else {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.strength.unpare"));
          }
        }
        else if (this._cells[2].itemInfo.RefineryLevel > 0 && _loc2_.Property1 == "35" || this._cells[2].itemInfo.RefineryLevel == 0 && _loc2_.Property1 == StoneType.STRENGTH) {
          if (!this._hasStone) {
            this.findCellAndDrop();
            this.reset();
          }
          else if (this._cells[this._stonePlace].itemInfo.Property1 == _loc2_.Property1) {
            this.findCellAndDrop();
            this.reset();
          }
          else {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.strength.typeUnpare"));
          }
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.strength.unpare"));
        }
      }
    }
  }

  findCellAndDrop(): void {
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      if (_loc1_ == 0 || _loc1_ == 3 || _loc1_ == 4) {
        if (this._cells[_loc1_].itemInfo == null) {
          this._cells[_loc1_].dragDrop(this._effect);
          this.reset();
          return;
        }
      }
      _loc1_++;
    }
    this._cells[0].dragDrop(this._effect);
    this.reset();
  }

  reset(): void {
    this._hasStone = false;
    this._hasItem = false;
    this._stonePlace = -1;
    this._effect = null;
  }

  dispose(): void {
    this.reset();
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(StrengthDragInArea, "store.view.strength.StrengthDragInArea", {
  fields(this: StrengthDragInArea) {
    this._hasStone = false;
    this._hasItem = false;
    this._stonePlace = -1;
    this._effect ??= null;
  },
});
