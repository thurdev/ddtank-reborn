// Gerado de `store/fineStore/view/pageBringUp/FineBringUpBagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $keys, $m } from "@ddt/flash/as3";
import { BagListView } from "../../../../bagAndInfo/bag/BagListView";
import { FineBringUpController } from "../../../FineBringUpController";
import { LatentEnergyManager } from "../../../../latentEnergy/LatentEnergyManager";
import { LockableBagCell } from "../../../../bagAndInfo/cell/LockableBagCell";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../../../bagAndInfo/cell/CellFactory";
import { PositionUtils } from "../../../../ddt/utils/PositionUtils";
import { InteractiveEvent } from "../../../../com/pickgliss/events/InteractiveEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DoubleClickManager } from "../../../../com/pickgliss/utils/DoubleClickManager";
import { CellEvent } from "../../../../ddt/events/CellEvent";
import { SocketManager } from "../../../../ddt/manager/SocketManager";
import { BagInfo } from "../../../../ddt/data/BagInfo";
import { BagEvent } from "../../../../ddt/events/BagEvent";
import type { CEvent } from "../../../../ddt/events/CEvent";
import type { LatentEnergyEvent } from "../../../../latentEnergy/LatentEnergyEvent";
import type { InventoryItemInfo } from "../../../../ddt/data/goods/InventoryItemInfo";
import type { BagCell } from "../../../../bagAndInfo/cell/BagCell";

export class FineBringUpBagListView extends BagListView {
  constructor(param1: number, param2: number = 7, param3: number = 49) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    super(param1, param2, param3);
    FineBringUpController.getInstance().addEventListener(LatentEnergyManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    FineBringUpController.getInstance().addEventListener(LatentEnergyManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
    FineBringUpController.getInstance().addEventListener(FineBringUpController.UPDATE_ITEM_LOCK_STATUS, $m(this, "onItemLockStatusUpdate"));
  }

  onItemLockStatusUpdate(param1: CEvent): void {
  }

  createCells(): void {
    var _loc1_: LockableBagCell = null;
    this._cells = new Dictionary();
    this._cellMouseOverBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverBgAsset");
    var _loc2_: number = 0;
    while (_loc2_ < this._cellNum) {
      _loc1_ = (CellFactory.instance.creteLockableBagCell(_loc2_) as LockableBagCell);
      _loc1_.lockDisplayObject = ComponentFactory.Instance.creatBitmap("asset.store.bringup.lock");
      PositionUtils.setPos(_loc1_.lockDisplayObject, "storeBringUp.cellLockPos");
      _loc1_.mouseOverEffBoolean = false;
      this.addChild(_loc1_);
      _loc1_.bagType = this._bagType;
      _loc1_.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
      _loc1_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "_cellOverEff"));
      _loc1_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "_cellOutEff"));
      _loc1_.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
      DoubleClickManager.Instance.enableDoubleClick(_loc1_);
      _loc1_.addEventListener(CellEvent.LOCK_CHANGED, $m(this, "__cellChanged"));
      this._cells.set(_loc1_.place, _loc1_);
      this._cellVec.push(_loc1_);
      _loc2_++;
    }
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (FineBringUpController.getInstance().usingLock == true) {
      return;
    }
    var _loc2_: LockableBagCell = $as(param1.target, LockableBagCell);
    if (_loc2_.info && _loc2_.info.FusionType == 0) {
      FineBringUpController.getInstance().isTopLevel();
      return;
    }
    super.__doubleClickHandler(param1);
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (FineBringUpController.getInstance().usingLock == true) {
      return;
    }
    var _loc2_: LockableBagCell = $as(param1.target, LockableBagCell);
    if (_loc2_.info && _loc2_.info.FusionType == 0) {
      FineBringUpController.getInstance().isTopLevel();
      return;
    }
    super.__clickHandler(param1);
  }

  equipMoveHandler(param1: LatentEnergyEvent): void {
    var _loc2_: InventoryItemInfo = param1.info;
    var _loc3_: number = 0;
    while (_loc3_ < this._cellNum) {
      if (this._cells.get(_loc3_).info == _loc2_) {
        this._cells.get(_loc3_).info = null;
        break;
      }
      _loc3_++;
    }
    SocketManager.Instance.out.sendMoveGoods(param1.info.BagType, param1.info.Place, BagInfo.STOREBAG, 0);
  }

  equipMoveHandler2(param1: LatentEnergyEvent): void {
    var _loc2_: BagCell = null;
    var _loc3_: InventoryItemInfo = param1.info;
    if (param1.moveType == 2) {
      for (_loc2_ of $each(this._cells)) {
        if (_loc2_.info == _loc3_) {
          return;
        }
      }
    }
    var _loc4_: number = 0;
    while (_loc4_ < this._cellNum) {
      if (!this._cells.get(_loc4_).info) {
        this._cells.get(_loc4_).info = _loc3_;
        break;
      }
      _loc4_++;
    }
  }

  setData(param1: BagInfo): void {
    var _loc2_: any = undefined;
    var _loc3_: InventoryItemInfo = null;
    if (this._bagdata == param1) {
      return;
    }
    if (this._bagdata != null) {
      this._bagdata.removeEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
    }
    this.clearDataCells();
    this._bagdata = param1;
    var _loc4_: Dictionary = FineBringUpController.getInstance().getPlaceMap();
    for (_loc2_ of $keys(_loc4_)) {
      _loc3_ = FineBringUpController.getInstance().getItem(_loc4_.get(_loc2_));
      if (_loc3_) {
        _loc3_.isMoveSpace = true;
      }
      this._cells.get(_loc2_).info = _loc3_;
    }
    this._bagdata.addEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
  }

  dispose(): void {
    FineBringUpController.getInstance().removeEventListener(LatentEnergyManager.EQUIP_MOVE, $m(this, "equipMoveHandler"));
    FineBringUpController.getInstance().removeEventListener(LatentEnergyManager.EQUIP_MOVE2, $m(this, "equipMoveHandler2"));
    FineBringUpController.getInstance().removeEventListener(FineBringUpController.UPDATE_ITEM_LOCK_STATUS, $m(this, "onItemLockStatusUpdate"));
    super.dispose();
  }

}
$class(FineBringUpBagListView, "store.fineStore.view.pageBringUp.FineBringUpBagListView");
