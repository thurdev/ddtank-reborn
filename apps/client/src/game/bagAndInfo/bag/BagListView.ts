// Gerado de `bagAndInfo/bag/BagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $keys, $m, $pre, int } from "@ddt/flash/as3";
import { SimpleTileList } from "../../com/pickgliss/ui/controls/container/SimpleTileList";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BagCell } from "../cell/BagCell";
import { CellFactory } from "../cell/CellFactory";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CellEvent } from "../../ddt/events/CellEvent";
import { Event } from "@ddt/flash/events/Event";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { BaseCell } from "../cell/BaseCell";
import type { BagInfo } from "../../ddt/data/BagInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { BagEvent } from "../../ddt/events/BagEvent";

export class BagListView extends SimpleTileList {
  declare _bagdata: BagInfo;
  declare _cellNum: number;
  declare _bagType: number;
  declare _page: number;
  declare _cells: Dictionary;
  declare _cellMouseOverBg: Bitmap;
  declare _cellVec: any[];
  declare _isSetFoodData: boolean;
  declare _currentBagType: number;

  static readonly BAG_CAPABILITY: number = 49;

  constructor(param1: number, param2: number = 7, param3: number = 49) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var $pre__cellNum: number = 0;
    $pre__cellNum = param3;
    var $pre__bagType: number = 0;
    $pre__bagType = param1;
    super(...$pre(new.target, { "_cellNum": $pre__cellNum, "_bagType": $pre__bagType }, [param2]) as [any]);
    this._vSpace = 0;
    this._hSpace = 0;
    this._cellVec = [];
    this.createCells();
  }

  createCells(): void {
    var _loc2_: number = 0;
    var _loc1_: any = null;
    this._cells = new Dictionary();
    this._cellMouseOverBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverBgAsset");
    _loc2_ = 0;
    while (_loc2_ < this._cellNum) {
      _loc1_ = (CellFactory.instance.createBagCell(_loc2_) as BagCell);
      _loc1_.mouseOverEffBoolean = false;
      this.addChild(_loc1_);
      _loc1_.bagType = this._bagType;
      _loc1_.addEventListener("interactive_click", $m(this, "__clickHandler"));
      _loc1_.addEventListener("mouseOver", $m(this, "_cellOverEff"));
      _loc1_.addEventListener("mouseOut", $m(this, "_cellOutEff"));
      _loc1_.addEventListener("interactive_double_click", $m(this, "__doubleClickHandler"));
      DoubleClickManager.Instance.enableDoubleClick(_loc1_);
      _loc1_.addEventListener("lockChanged", $m(this, "__cellChanged"));
      this._cells.set(_loc1_.place, _loc1_);
      this._cellVec.push(_loc1_);
      _loc2_++;
    }
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (($as(param1.currentTarget, BagCell)).info != null) {
      SoundManager.instance.play("008");
      this.dispatchEvent(new CellEvent(CellEvent.DOUBLE_CLICK, param1.currentTarget));
    }
  }

  __cellChanged(param1: Event): void {
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (($as(param1.currentTarget, BagCell)).info != null) {
      this.dispatchEvent(new CellEvent(CellEvent.ITEM_CLICK, param1.currentTarget, false, false, param1.ctrlKey));
    }
  }

  _cellOverEff(param1: MouseEvent): void {
    (param1.currentTarget as BagCell).onParentMouseOver(this._cellMouseOverBg);
  }

  _cellOutEff(param1: MouseEvent): void {
    (param1.currentTarget as BagCell).onParentMouseOut();
  }

  setCellInfo(param1: number, param2: InventoryItemInfo): void {
    param1 |= 0;
    if (!this._cells.get(param1)) {
      return;
    }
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

  clearDataCells(): void {
    var _loc1_: any = undefined;
    var _loc2_: any = this._cells;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.info = null;
    }
  }

  set currentBagType(param1: number) {
    param1 |= 0;
    this._currentBagType = param1;
  }

  setData(param1: BagInfo): void {
    var _loc3_: any = undefined;
    this._isSetFoodData = false;
    if (this._bagdata == param1 && param1.BagType != 0 && param1.BagType != 1) {
      return;
    }
    if (this._bagdata != null) {
      this._bagdata.removeEventListener("update", $m(this, "__updateGoods"));
    }
    this.clearDataCells();
    this._bagdata = param1;
    var _loc2_: any[] = [];
    var _loc4_: any = this._bagdata.items;
    for (_loc3_ of $keys(this._bagdata.items)) {
      if (this._cells.get(_loc3_) != null) {
        if (this._currentBagType == 5) {
          if (this._bagdata.items.get(_loc3_).CategoryID == 50 || this._bagdata.items.get(_loc3_).CategoryID == 51 || this._bagdata.items.get(_loc3_).CategoryID == 52) {
            this._bagdata.items.get(_loc3_).isMoveSpace = true;
            this._cells.get(_loc3_).info = this._bagdata.items.get(_loc3_);
            _loc2_.push(this._cells.get(_loc3_));
          }
        }
        else {
          this._bagdata.items.get(_loc3_).isMoveSpace = true;
          this._cells.get(_loc3_).info = this._bagdata.items.get(_loc3_);
        }
      }
    }
    this._bagdata.addEventListener("update", $m(this, "__updateGoods"));
    if (this._currentBagType == 5) {
      this._cellsSort$BagListView(_loc2_);
    }
  }

  sortItems$BagListView(): void {
    var _loc3_: any = undefined;
    var _loc1_: any = null;
    var _loc2_: any[] = [];
    var _loc4_: any = this._bagdata.items;
    for (_loc3_ of $keys(this._bagdata.items)) {
      _loc1_ = this._bagdata.items.get(_loc3_);
      if (this._cells.get(_loc3_) != null && _loc1_) {
        if (_loc1_.CategoryID == 50 || _loc1_.CategoryID == 51 || _loc1_.CategoryID == 52) {
          (this._cells.get(_loc3_) as BaseCell).info = _loc1_;
          _loc2_.push(this._cells.get(_loc3_));
        }
      }
    }
    this._cellsSort$BagListView(_loc2_);
  }

  _cellsSort$BagListView(param1: any[]): void {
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

  __updateFoodGoods(param1: BagEvent): void {
    var _loc7_: any = undefined;
    var _loc10_: number = 0;
    var _loc9_: any = undefined;
    var _loc6_: any = undefined;
    var _loc3_: number = 0;
    var _loc5_: any = null;
    var _loc4_: any = null;
    var _loc2_: any = null;
    if (!this._bagdata) {
      return;
    }
    var _loc8_: Dictionary = param1.changedSlots;
    var _loc11_: any = _loc8_;
    for (_loc7_ of $each(_loc8_)) {
      _loc3_ = -1;
      _loc5_ = null;
      _loc10_ = 0;
      _loc9_ = this._bagdata.items;
      for (_loc6_ of $keys(this._bagdata.items)) {
        _loc4_ = $as(this._bagdata.items.get(_loc6_), InventoryItemInfo);
        if (_loc7_.ItemID == _loc4_.ItemID) {
          _loc5_ = _loc7_;
          _loc3_ = int(_loc6_);
          break;
        }
      }
      if (_loc3_ != -1) {
        _loc2_ = this._bagdata.getItemAt(_loc3_);
        if (_loc2_) {
          _loc2_.Count = _loc5_.Count;
          if (this._cells.get(_loc3_).info) {
            this.setCellInfo(_loc3_, null);
          }
          else {
            this.setCellInfo(_loc3_, _loc2_);
          }
        }
        else {
          this.setCellInfo(_loc3_, null);
        }
        this.dispatchEvent(new Event("change"));
      }
    }
  }

  __updateGoods(param1: BagEvent): void {
    var _loc6_: number = 0;
    var _loc5_: any = undefined;
    var _loc3_: any = undefined;
    var _loc4_: any = null;
    var _loc2_: any = null;
    if (this._isSetFoodData) {
      this.__updateFoodGoods(param1);
    }
    else {
      _loc4_ = param1.changedSlots;
      _loc6_ = 0;
      _loc5_ = _loc4_;
      for (_loc3_ of $each(_loc4_)) {
        _loc2_ = this._bagdata.getItemAt(_loc3_.Place);
        if (_loc2_) {
          if (this._currentBagType == 5) {
            if (_loc2_.CategoryID != 50 && _loc2_.CategoryID != 51 && _loc2_.CategoryID != 52) {
              this.setCellInfo(_loc3_.Place, null);
              continue;
            }
          }
          this.setCellInfo(_loc2_.Place, _loc2_);
        }
        else {
          this.setCellInfo(_loc3_.Place, null);
        }
        this.dispatchEvent(new Event("change"));
      }
    }
    if (this._currentBagType == 5) {
      this.sortItems$BagListView();
    }
  }

  dispose(): void {
    var _loc1_: any = undefined;
    if (this._bagdata != null) {
      this._bagdata.removeEventListener("update", $m(this, "__updateGoods"));
      this._bagdata = null;
    }
    var _loc2_: any = this._cells;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener("interactive_click", $m(this, "__clickHandler"));
      _loc1_.removeEventListener("lockChanged", $m(this, "__cellChanged"));
      _loc1_.removeEventListener("mouseOver", $m(this, "_cellOverEff"));
      _loc1_.removeEventListener("mouseOut", $m(this, "_cellOutEff"));
      _loc1_.removeEventListener("interactive_double_click", $m(this, "__doubleClickHandler"));
      DoubleClickManager.Instance.disableDoubleClick(_loc1_);
      _loc1_.dispose();
    }
    this._cells = null;
    this._cellVec = null;
    if (this._cellMouseOverBg) {
      if (this._cellMouseOverBg.parent) {
        this._cellMouseOverBg.parent.removeChild(this._cellMouseOverBg);
      }
      this._cellMouseOverBg.bitmapData.dispose();
    }
    this._cellMouseOverBg = null;
    super.dispose();
  }

  get cells(): Dictionary {
    return this._cells;
  }

  updateBankBag(param1: number): void {
    param1 |= 0;
  }

  checkBankCell(): number {
    return 0;
  }

}
$class(BagListView, "bagAndInfo.bag.BagListView", {
  fields(this: BagListView) {
    this._bagdata ??= null;
    this._cellNum ??= 0;
    this._bagType ??= 0;
    this._page ??= 0;
    this._cells ??= null;
    this._cellMouseOverBg ??= null;
    this._cellVec ??= null;
    this._isSetFoodData ??= false;
    this._currentBagType ??= 0;
  },
  describe: "a:currentBagType:int:writeonly;a:cells:flash.utils::Dictionary:readonly",
});
