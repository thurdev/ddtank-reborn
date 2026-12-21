// Gerado de `changeColor/view/ColorChangeBagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $keys, $m } from "@ddt/flash/as3";
import { BagListView } from "../../bagAndInfo/bag/BagListView";
import { ChangeColorBagCell } from "./ChangeColorBagCell";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { CellEvent } from "../../ddt/events/CellEvent";
import { BagEvent } from "../../ddt/events/BagEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { ChangeColorCellEvent } from "../ChangeColorCellEvent";
import type { BagInfo } from "../../ddt/data/BagInfo";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class ColorChangeBagListView extends BagListView {
  constructor() {
    super(1);
  }

  createCells(): void {
    var _loc2_: ChangeColorBagCell = null;
    this._cells = new Dictionary();
    var _loc1_: number = 0;
    while (_loc1_ < 49) {
      _loc2_ = new ChangeColorBagCell(_loc1_);
      this.addChild(_loc2_);
      _loc2_.bagType = this._bagType;
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
      _loc2_.addEventListener(CellEvent.LOCK_CHANGED, $m(this, "__cellChanged"));
      this._cells.set(_loc2_.place, _loc2_);
      _loc1_++;
    }
  }

  setData(param1: BagInfo): void {
    var _loc3_: any = null;
    if (this._bagdata == param1) {
      return;
    }
    if (this._bagdata != null) {
      this._bagdata.removeEventListener(BagEvent.UPDATE, $m(this, "__updateGoodsII"));
    }
    this._bagdata = param1;
    var _loc2_: number = 0;
    for (_loc3_ of $keys(this._bagdata.items)) {
      this._cells.get(_loc2_++).info = this._bagdata.items.get(_loc3_);
    }
    this._bagdata.addEventListener(BagEvent.UPDATE, $m(this, "__updateGoodsII"));
  }

  __updateGoodsII(param1: BagEvent): void {
    var _loc3_: InventoryItemInfo = null;
    var _loc4_: InventoryItemInfo = null;
    var _loc2_: Dictionary = param1.changedSlots;
    for (_loc3_ of $each(_loc2_)) {
      _loc4_ = PlayerManager.Instance.Self.Bag.getItemAt(_loc3_.Place);
      if (_loc4_) {
        this.updateItem(_loc4_);
      }
      else {
        this.removeBagItem(_loc3_);
      }
    }
  }

  updateItem(param1: InventoryItemInfo): void {
    var _loc2_: number = 0;
    while (_loc2_ < 49) {
      if (this._cells.get(_loc2_).itemInfo && this._cells.get(_loc2_).itemInfo.Place == param1.Place) {
        this._cells.get(_loc2_).info = param1;
        return;
      }
      _loc2_++;
    }
    var _loc3_: number = 0;
    while (_loc3_ < 49) {
      if (this._cells.get(_loc3_).itemInfo == null) {
        this._cells.get(_loc3_).info = param1;
        return;
      }
      _loc3_++;
    }
  }

  removeBagItem(param1: InventoryItemInfo): void {
    var _loc2_: number = 0;
    while (_loc2_ < 49) {
      if (this._cells.get(_loc2_).itemInfo && this._cells.get(_loc2_).itemInfo.Place == param1.Place) {
        this._cells.get(_loc2_).info = null;
        return;
      }
      _loc2_++;
    }
  }

  __cellClick(param1: MouseEvent): void {
    if (($as(param1.currentTarget, BagCell)).locked == false && ($as(param1.currentTarget, BagCell)).info != null) {
      this.dispatchEvent(new ChangeColorCellEvent(ChangeColorCellEvent.CLICK, $as(param1.currentTarget, BagCell), true));
    }
  }

  dispose(): void {
    var _loc1_: any = null;
    if (this._bagdata != null) {
      this._bagdata.removeEventListener(BagEvent.UPDATE, $m(this, "__updateGoodsII"));
      this._bagdata = null;
    }
    for (_loc1_ of $keys(this._cells)) {
      this._cells.get(_loc1_).removeEventListener(MouseEvent.CLICK, $m(this, "__cellClick"));
      this._cells.get(_loc1_).removeEventListener(CellEvent.LOCK_CHANGED, $m(this, "__cellChanged"));
      this._cells.get(_loc1_).dispose();
      this._cells.set(_loc1_, null);
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ColorChangeBagListView, "changeColor.view.ColorChangeBagListView");
