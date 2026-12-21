// Gerado de `bagAndInfo/bag/BankBagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $keys, $m, $pre } from "@ddt/flash/as3";
import { BagListView } from "./BagListView";
import { Event } from "@ddt/flash/events/Event";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BagCell } from "../cell/BagCell";
import { CellFactory } from "../cell/CellFactory";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { BagInfo } from "../../ddt/data/BagInfo";
import type { BagPageButton } from "./BagPageButton";
import type { BagEvent } from "../../ddt/events/BagEvent";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class BankBagListView extends BagListView {
  declare _allBagData: BagInfo;
  declare _startIndex: number;
  declare _stopIndex: number;
  declare _pageBtn: BagPageButton;

  constructor(param1: number, param2: number = 0, param3: number = 99, param4: number = 10, param5: number = 1) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    var $pre__startIndex: number = 0;
    $pre__startIndex = param2;
    var $pre__stopIndex: number = 0;
    $pre__stopIndex = param3;
    super(...$pre(new.target, { "_startIndex": $pre__startIndex, "_stopIndex": $pre__stopIndex }, [param1, param4, 100]) as [any, any, any]);
    this._page = param5;
  }

  setData(param1: BagInfo): void {
    var _loc3_: any = undefined;
    if (this._bagdata != null) {
      this._bagdata.removeEventListener("update", $m(this, "__updateGoods"));
    }
    this.clearDataCells();
    this._bagdata = param1;
    var _loc4_: any = this._bagdata.items;
    for (_loc3_ of $keys(this._bagdata.items)) {
      if (this._cells.get(_loc3_) != null) {
        this._bagdata.items.get(_loc3_).isMoveSpace = true;
        this._cells.get(_loc3_).info = this._bagdata.items.get(_loc3_);
      }
    }
    this._bagdata.addEventListener("update", $m(this, "__updateGoods"));
  }

  __updateGoods(param1: BagEvent): void {
    var _loc3_: any = undefined;
    var _loc4_: any = null;
    var _loc2_: any = null;
    _loc4_ = param1.changedSlots;
    var _loc5_: any = _loc4_;
    for (_loc3_ of $each(_loc4_)) {
      _loc2_ = this._bagdata.getItemAt(_loc3_.Place);
      if (_loc2_) {
        this.setCellInfo(_loc2_.Place, _loc2_);
      }
      else {
        this.setCellInfo(_loc3_.Place, null);
      }
      this.dispatchEvent(new Event("change"));
    }
  }

  createCells(): void {
    var _loc2_: number = 0;
    var _loc1_: any = null;
    this._cells = new Dictionary();
    this._cellMouseOverBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverBgAsset");
    _loc2_ = this._startIndex;
    while (_loc2_ < this._stopIndex) {
      _loc1_ = $as(CellFactory.instance.createBagCell(_loc2_), BagCell);
      _loc1_.mouseOverEffBoolean = false;
      this.addChild(_loc1_);
      _loc1_.addEventListener("interactive_click", $m(this, "__clickHandler"));
      _loc1_.addEventListener("mouseOver", $m(this, "_cellOverEff"));
      _loc1_.addEventListener("mouseOut", $m(this, "_cellOutEff"));
      _loc1_.addEventListener("interactive_double_click", $m(this, "__doubleClickHandler"));
      DoubleClickManager.Instance.enableDoubleClick(_loc1_);
      _loc1_.addEventListener("lockChanged", $m(this, "__cellChanged"));
      _loc1_.bagType = this._bagType;
      _loc1_.addEventListener("lockChanged", $m(this, "__cellChanged"));
      this._cells.set(_loc1_.place, _loc1_);
      this._cellVec.push(_loc1_);
      _loc2_++;
    }
    if (_loc2_ == this._stopIndex) {
      if (this._page == 1) {
        this._pageBtn = ComponentFactory.Instance.creatComponentByStylename("core.bag.upBtn");
      }
      else {
        this._pageBtn = ComponentFactory.Instance.creatComponentByStylename("core.bag.downBtn");
      }
      this._pageBtn.addEventListener("click", $m(this, "__onPageChange"));
      this.addChild(this._pageBtn);
    }
  }

  setCellInfo(param1: number, param2: InventoryItemInfo): void {
    param1 |= 0;
    if (param1 >= this._startIndex && param1 < this._stopIndex) {
      if (param2 == null) {
        this._cells.get(param1).info = null;
        return;
      }
      if (param2.Count == 0) {
        this._cells.get(param1).info = null;
      }
      else {
        this._cells.get(param1).info = param2;
      }
    }
  }

  __onPageChange(param1: MouseEvent): void {
    var _loc2_: any = undefined;
    var _loc7_: number = 0;
    var _loc6_: any = undefined;
    var _loc3_: any = undefined;
    if (this._pageBtn) {
      this._pageBtn.removeEventListener("click", $m(this, "__onPageChange"));
      ObjectUtils.disposeObject(this._pageBtn);
      this._pageBtn = null;
    }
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
      this._startIndex = 99;
      this._stopIndex = 198;
      this._cellVec = [];
      this.createCells();
      this.setData(PlayerManager.Instance.Self.BankBag);
    }
    else {
      this._page = 1;
      this._startIndex = 0;
      this._stopIndex = 99;
      this._cellVec = [];
      this.createCells();
      this.setData(PlayerManager.Instance.Self.BankBag);
    }
  }

  checkConsortiaStoreCell(): number {
    var _loc1_: any = undefined;
    var _loc2_: any = this._cells;
    for (_loc1_ of $each(this._cells)) {
      if (!_loc1_.info) {
        return 0;
      }
    }
    return 3;
  }

  dispose(): void {
    if (this._pageBtn) {
      this._pageBtn.removeEventListener("click", $m(this, "__onPageChange"));
      ObjectUtils.disposeObject(this._pageBtn);
      this._pageBtn = null;
    }
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BankBagListView, "bagAndInfo.bag.BankBagListView", {
  fields(this: BankBagListView) {
    this._allBagData ??= null;
    this._startIndex ??= 0;
    this._stopIndex ??= 0;
    this._pageBtn ??= null;
  },
  describe: "v:_startIndex:int;v:_stopIndex:int",
});
