// Gerado de `auctionHouse/view/AuctionBagEquipListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $keys, $m } from "@ddt/flash/as3";
import { BagEquipListView } from "../../bagAndInfo/bag/BagEquipListView";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BagInfo } from "../../ddt/data/BagInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { BagEvent } from "../../ddt/events/BagEvent";

export class AuctionBagEquipListView extends BagEquipListView {
  constructor(param1: number, param2: number = 31, param3: number = 79, param4: number = 7, param5: number = 1) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    super(param1, param2, param3);
    this._startIndex = param2;
    this._stopIndex = param3;
    this._page = param5;
  }

  createCells(): void {
    var _loc1_: number = 0;
    this._cells = new Dictionary();
    this._cellMouseOverBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverBgAsset");
    if (this._page == 2) {
      this.creatCell$AuctionBagEquipListView(79);
    }
    _loc1_ = this._startIndex;
    while (_loc1_ < this._stopIndex) {
      this.creatCell$AuctionBagEquipListView(_loc1_);
      _loc1_++;
    }
    if (_loc1_ == this._stopIndex) {
      if (this._page == 1) {
        if (this._pageDownBtn && this._pageDownBtn.parent) {
          this._pageDownBtn.parent.removeChild(this._pageDownBtn);
        }
        this.addChild(this._pageUpBtn);
      }
      else if (this._page == 2) {
        if (this._pageUpBtn && this._pageUpBtn.parent) {
          this._pageUpBtn.parent.removeChild(this._pageUpBtn);
        }
        this.addChild(this._pageDownBtn);
      }
    }
  }

  creatCell$AuctionBagEquipListView(param1: number): void {
    param1 |= 0;
    var _loc2_: BagCell = $as(CellFactory.instance.createBagCell(param1), BagCell);
    _loc2_.mouseOverEffBoolean = false;
    this.addChild(_loc2_);
    _loc2_.addEventListener("interactive_click", $m(this, "__clickHandler"));
    _loc2_.addEventListener("interactive_double_click", $m(this, "__doubleClickHandler"));
    DoubleClickManager.Instance.enableDoubleClick(_loc2_);
    _loc2_.bagType = this._bagType;
    _loc2_.addEventListener("lockChanged", $m(this, "__cellChanged"));
    this._cells.set(_loc2_.place, _loc2_);
    this._cellVec.push(_loc2_);
  }

  setData(param1: BagInfo): void {
    var _loc3_: any = undefined;
    if (this._bagdata != null) {
      this._bagdata.removeEventListener("update", $m(this, "__updateGoods"));
    }
    this._bagdata = param1;
    var _loc2_: any[] = [];
    var _loc4_: any = this._bagdata.items;
    for (_loc3_ of $keys(this._bagdata.items)) {
      if (this._cells.get(_loc3_) != null && this._bagdata.items.get(_loc3_).IsBinds == false) {
        this._cells.get(_loc3_).info = this._bagdata.items.get(_loc3_);
        _loc2_.push(this._cells.get(_loc3_));
      }
    }
    this._bagdata.addEventListener("update", $m(this, "__updateGoods"));
    this._cellsSort$AuctionBagEquipListView(_loc2_);
  }

  __onPageChange$AuctionBagEquipListView(param1: MouseEvent): void {
    var _loc2_: any = undefined;
    var _loc7_: number = 0;
    var _loc6_: any = undefined;
    var _loc3_: any = undefined;
    var _loc4_: any = this._cells;
    for (_loc2_ of $each(this._cells)) {
      _loc2_.removeEventListener("interactive_click", $m(this, "__clickHandler"));
      _loc2_.removeEventListener("interactive_double_click", $m(this, "__doubleClickHandler"));
      DoubleClickManager.Instance.disableDoubleClick(_loc2_);
      _loc2_.removeEventListener("lockChanged", $m(this, "__cellChanged"));
    }
    _loc7_ = 0;
    _loc6_ = this._cells;
    for (_loc3_ of $each(this._cells)) {
      _loc3_.removeEventListener("interactive_click", $m(this, "__clickHandler"));
      _loc3_.removeEventListener("lockChanged", $m(this, "__cellChanged"));
      _loc3_.removeEventListener("mouseOver", $m(this, "_cellOverEff"));
      _loc3_.removeEventListener("mouseOut", $m(this, "_cellOutEff"));
      _loc3_.removeEventListener("interactive_double_click", $m(this, "__doubleClickHandler"));
      DoubleClickManager.Instance.disableDoubleClick(_loc3_);
      _loc3_.dispose();
    }
    this._cells = null;
    this._cellVec = null;
    if (this._page == 1) {
      this._page = 2;
      this._startIndex = 80;
      this._stopIndex = 127;
      this._cellVec = [];
      this.createCells();
      this.setData(PlayerManager.Instance.Self.Bag);
    }
    else {
      this._page = 1;
      this._startIndex = 31;
      this._stopIndex = 79;
      this._cellVec = [];
      this.createCells();
      this.setData(PlayerManager.Instance.Self.Bag);
    }
  }

  __updateGoods(param1: BagEvent): void {
    var _loc3_: any = undefined;
    var _loc2_: any = null;
    var _loc4_: Dictionary = param1.changedSlots;
    var _loc5_: any = _loc4_;
    for (_loc3_ of $each(_loc4_)) {
      _loc2_ = this._bagdata.getItemAt(_loc3_.Place);
      if (_loc2_ && _loc2_.IsBinds == false) {
        this.setCellInfo(_loc2_.Place, _loc2_);
      }
      else {
        this.setCellInfo(_loc3_.Place, null);
      }
      this.dispatchEvent(new Event("change"));
    }
  }

  _cellsSort$AuctionBagEquipListView(param1: any[]): void {
    var _loc6_: number = 0;
    var _loc4_: number = NaN;
    var _loc5_: number = NaN;
    var _loc3_: number = 0;
    var _loc2_: any = null;
    if (param1.length <= 0) {
      return;
    }
    _loc6_ = 0;
    while (_loc6_ < param1.length) {
      _loc4_ = Number(param1[_loc6_].x);
      _loc5_ = Number(param1[_loc6_].y);
      _loc3_ = this._cellVec.indexOf(param1[_loc6_]);
      _loc2_ = this._cellVec[_loc6_];
      param1[_loc6_].x = _loc2_.x;
      param1[_loc6_].y = _loc2_.y;
      _loc2_.x = _loc4_;
      _loc2_.y = _loc5_;
      this._cellVec[_loc6_] = param1[_loc6_];
      this._cellVec[_loc3_] = _loc2_;
      _loc6_++;
    }
  }

  dispose(): void {
    var _loc1_: any = undefined;
    if (this._pageUpBtn) {
      this._pageUpBtn.removeEventListener("click", $m(this, "__onPageChange$AuctionBagEquipListView"));
      ObjectUtils.disposeObject(this._pageUpBtn);
      this._pageUpBtn = null;
    }
    if (this._pageDownBtn) {
      this._pageDownBtn.removeEventListener("click", $m(this, "__onPageChange$AuctionBagEquipListView"));
      ObjectUtils.disposeObject(this._pageDownBtn);
      this._pageDownBtn = null;
    }
    var _loc2_: any = this._cells;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener("interactive_click", $m(this, "__clickHandler"));
      _loc1_.removeEventListener("interactive_double_click", $m(this, "__doubleClickHandler"));
      DoubleClickManager.Instance.disableDoubleClick(_loc1_);
      _loc1_.removeEventListener("lockChanged", $m(this, "__cellChanged"));
    }
    this._cellMouseOverBg = null;
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionBagEquipListView, "auctionHouse.view.AuctionBagEquipListView");
