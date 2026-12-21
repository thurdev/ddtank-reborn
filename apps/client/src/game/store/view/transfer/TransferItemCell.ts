// Gerado de `store/view/transfer/TransferItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { StoreCell } from "../../StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { DragEffect } from "../../../bagAndInfo/cell/DragEffect";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../ddt/data/BagInfo";
import { DragManager } from "../../../ddt/manager/DragManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class TransferItemCell extends StoreCell {
  declare _categoryID: number;
  declare _isComposeStrength: boolean;
  declare _refinery: number;

  constructor(param1: number) {
    param1 |= 0;
    var _loc2_: Sprite = new Sprite();
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.EquipCellBG");
    _loc2_.addChild(_loc3_);
    super(_loc2_, param1);
    this._isComposeStrength = false;
  }

  set Refinery(param1: number) {
    param1 |= 0;
    this._refinery = param1;
  }

  get Refinery(): number {
    return this._refinery;
  }

  set isComposeStrength(param1: boolean) {
    this._isComposeStrength = param1;
  }

  set categoryId(param1: number) {
    param1 = +param1;
    this._categoryID = param1;
  }

  checkComposeStrengthen(): boolean {
    if (this.itemInfo.StrengthenLevel > 0) {
      return true;
    }
    if (this.itemInfo.AttackCompose > 0) {
      return true;
    }
    if (this.itemInfo.DefendCompose > 0) {
      return true;
    }
    if (this.itemInfo.LuckCompose > 0) {
      return true;
    }
    if (this.itemInfo.AgilityCompose > 0) {
      return true;
    }
    return false;
  }

  set index(param1: number) {
    param1 |= 0;
    this._index = param1;
  }

  dragDrop(param1: DragEffect): void {
    if (PlayerManager.Instance.Self.bagLocked) {
      return;
    }
    var _loc2_: InventoryItemInfo = $as(param1.data, InventoryItemInfo);
    if (_loc2_ && param1.action != DragEffect.SPLIT) {
      param1.action = DragEffect.NONE;
      if (!_loc2_.CanCompose && !_loc2_.CanStrengthen && !_loc2_.isCanLatentEnergy) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.TransferItemCell.object"));
        return;
      }
      if (_loc2_.Level != 3) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.TransferItemCell.object"));
        return;
      }
      if (this._isComposeStrength) {
        if (!this.checkComposeStrengthen()) {
          return;
        }
      }
      if (this._categoryID > 0) {
        if (_loc2_.CategoryID != this._categoryID) {
          if (!_loc2_.CanEquip) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.TransferItemCell.current"));
            return;
          }
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.TransferItemCell.put"));
          return;
        }
      }
      if (_loc2_.CanEquip) {
        SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, BagInfo.STOREBAG, this.index, 1);
        DragManager.acceptDrag(this, DragEffect.NONE);
        return;
      }
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("store.view.fusion.TransferItemCell.current"));
    }
  }

  dispose(): void {
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get index(): any { return super.index; }
}
$class(TransferItemCell, "store.view.transfer.TransferItemCell", {
  fields(this: TransferItemCell) {
    this._categoryID = -1;
    this._isComposeStrength ??= false;
    this._refinery = -1;
  },
  describe: "a:Refinery:int:readwrite;a:isComposeStrength:Boolean:writeonly;a:categoryId:Number:writeonly;a:index:int:writeonly",
});
