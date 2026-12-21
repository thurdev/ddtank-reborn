// Gerado de `equipretrieve/view/RetrieveBagcell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is } from "@ddt/flash/as3";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { DragEffect } from "../../bagAndInfo/cell/DragEffect";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { DragManager } from "../../ddt/manager/DragManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { RetrieveModel } from "../RetrieveModel";
import { SellGoodsBtn } from "../../bagAndInfo/bag/SellGoodsBtn";
import { BreakGoodsBtn } from "../../bagAndInfo/bag/BreakGoodsBtn";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class RetrieveBagcell extends BagCell {
  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: Sprite = null) {
    param1 |= 0;
    super(param1, param2, param3, param4);
  }

  dragDrop(param1: DragEffect): void {
    var _loc2_: InventoryItemInfo = null;
    var _loc3_: any = null;
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      param1.action = DragEffect.NONE;
      super.dragStop(param1);
      return;
    }
    if ($is(param1.data, InventoryItemInfo)) {
      _loc2_ = $as(param1.data, InventoryItemInfo);
      if (this.locked) {
        if (_loc2_ == this.info) {
          this.locked = false;
          DragManager.acceptDrag(this);
        }
        else {
          DragManager.acceptDrag(this, DragEffect.NONE);
        }
      }
      else {
        if (this._bagType == 11 || _loc2_.BagType == 11) {
          if (param1.action == DragEffect.SPLIT) {
            param1.action = DragEffect.NONE;
          }
          else if (this._bagType != 11) {
            SocketManager.Instance.out.sendMoveGoods(BagInfo.CONSORTIA, _loc2_.Place, this._bagType, this.place, _loc2_.Count);
            param1.action = DragEffect.NONE;
          }
          else if (this._bagType == _loc2_.BagType) {
            if (this.place >= PlayerManager.Instance.Self.consortiaInfo.StoreLevel * 10) {
              param1.action = DragEffect.NONE;
            }
            else {
              SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, _loc2_.BagType, this.place, _loc2_.Count);
            }
          }
          else if (PlayerManager.Instance.Self.consortiaInfo.StoreLevel < 1) {
            MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.ConsortiaClubView.cellDoubleClick"));
            param1.action = DragEffect.NONE;
          }
          else {
            SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, this._bagType, this.place, _loc2_.Count);
            param1.action = DragEffect.NONE;
          }
        }
        else if (_loc2_.BagType == this._bagType) {
          SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, _loc2_.BagType, this.place, -1);
          param1.action = DragEffect.NONE;
        }
        else if (_loc2_.BagType != this._bagType) {
          _loc3_ = RetrieveModel.Instance.getSaveCells(_loc2_.Place);
          SocketManager.Instance.out.sendMoveGoods(_loc2_.BagType, _loc2_.Place, _loc3_.BagType, _loc3_.Place, _loc2_.Count);
          param1.action = DragEffect.NONE;
        }
        DragManager.acceptDrag(this);
      }
    }
    else if ($is(param1.data, SellGoodsBtn)) {
      if (!this.locked && this._info && this._bagType != 11) {
        this.locked = true;
        DragManager.acceptDrag(this);
      }
    }
    else if ($is(param1.data, BreakGoodsBtn)) {
      if (!this.locked && this._info) {
        DragManager.acceptDrag(this);
      }
    }
    _loc2_ = null;
  }

  get itemBagType(): number {
    if (this.info && (this.info.CategoryID == 10 || this.info.CategoryID == 11 || this.info.CategoryID == 12)) {
      return BagInfo.PROPBAG;
    }
    return BagInfo.EQUIPBAG;
  }

}
$class(RetrieveBagcell, "equipretrieve.view.RetrieveBagcell");
