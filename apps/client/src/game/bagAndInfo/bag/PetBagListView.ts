// Gerado de `bagAndInfo/bag/PetBagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $keys, $m, $pre, int } from "@ddt/flash/as3";
import { BagListView } from "./BagListView";
import { BagInfo } from "../../ddt/data/BagInfo";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { BagCell } from "../cell/BagCell";
import { CellFactory } from "../cell/CellFactory";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CellEvent } from "../../ddt/events/CellEvent";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaseCell } from "../cell/BaseCell";
import { Event } from "@ddt/flash/events/Event";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import type { BagPageButton } from "./BagPageButton";
import type { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { BagEvent } from "../../ddt/events/BagEvent";

export class PetBagListView extends BagListView {
  declare _allBagData: BagInfo;
  declare _startIndex: number;
  declare _stopIndex: number;
  declare _pageBtn: BagPageButton;

  static readonly PET_BAG_CAPABILITY: number = 96;

  constructor(param1: number, param2: number = 0, param3: number = 48, param4: number = 7, param5: number = 1) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    var $pre__startIndex: number = 0;
    $pre__startIndex = param2;
    var $pre__stopIndex: number = 0;
    $pre__stopIndex = param3;
    super(...$pre(new.target, { "_startIndex": $pre__startIndex, "_stopIndex": $pre__stopIndex }, [param1, param4, 49]) as [any, any, any]);
    this._page = param5;
  }

  setData(param1: BagInfo): void {
    if (this._bagdata != null) {
      this._bagdata.removeEventListener("update", $m(this, "__updateGoods"));
    }
    this._bagdata = param1;
    this._allBagData = param1;
    this._bagdata.addEventListener("update", $m(this, "__updateGoods"));
    this.sortItems$PetBagListView();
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

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (($as(param1.currentTarget, BagCell)).info != null) {
      SoundManager.instance.play("008");
      this.dispatchEvent(new CellEvent("doubleclick", param1.currentTarget));
    }
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (param1.currentTarget) {
      this.dispatchEvent(new CellEvent("itemclick", param1.currentTarget, false, false, param1.ctrlKey));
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
      this._startIndex = 48;
      this._stopIndex = 96;
      this._cellVec = [];
      this.createCells();
      this.setData(PlayerManager.Instance.Self.PropBag);
    }
    else {
      this._page = 1;
      this._startIndex = 0;
      this._stopIndex = 48;
      this._cellVec = [];
      this.createCells();
      this.setData(PlayerManager.Instance.Self.PropBag);
    }
  }

  sortItems$PetBagListView(): void {
    var _loc3_: any = undefined;
    var _loc1_: any = null;
    var _loc2_: any[] = [];
    var _loc4_: any = this._bagdata.items;
    for (_loc3_ of $keys(this._bagdata.items)) {
      _loc1_ = this._bagdata.items.get(_loc3_);
      if (this._cells.get(_loc3_) != null && _loc1_) {
        if (_loc1_.CategoryID == 34 || _loc1_.CategoryID == 32) {
          (this._cells.get(_loc3_) as BaseCell).info = _loc1_;
          _loc2_.push(this._cells.get(_loc3_));
        }
      }
    }
    this._cellsSort$PetBagListView(_loc2_);
  }

  __updateGoods(param1: BagEvent): void {
    var _loc3_: any = undefined;
    var _loc2_: any = null;
    if (!this._bagdata) {
      return;
    }
    var _loc4_: Dictionary = param1.changedSlots;
    var _loc5_: any = _loc4_;
    for (_loc3_ of $each(_loc4_)) {
      _loc2_ = this._bagdata.getItemAt(_loc3_.Place);
      if (_loc2_ && _loc2_.CategoryID == 34) {
        this.setCellInfo(_loc3_.Place, _loc2_);
      }
      else {
        this.setCellInfo(_loc3_.Place, null);
      }
    }
    this.sortItems$PetBagListView();
    this.dispatchEvent(new Event("change"));
  }

  updateFoodBagList(): void {
    var _loc5_: number = 0;
    var _loc3_: any = null;
    var _loc2_: BagInfo = new BagInfo(BagInfo.PROPBAG, PetBagListView.PET_BAG_CAPABILITY);
    var _loc4_: DictionaryData = new DictionaryData();
    var _loc1_: number = 0;
    _loc5_ = 0;
    while (_loc5_ < PetBagListView.PET_BAG_CAPABILITY) {
      _loc3_ = this._allBagData.items.get(_loc5_.toString());
      if (this._cells.get(_loc5_) != null) {
        if (_loc3_ && _loc3_.CategoryID == 34) {
          _loc3_.isMoveSpace = false;
          this._cells.get(_loc1_).info = _loc3_;
          _loc4_.add(_loc1_, _loc3_);
          _loc1_++;
        }
      }
      _loc5_++;
    }
    _loc2_.items = _loc4_;
    this._bagdata = _loc2_;
  }

  getItemIndex(param1: InventoryItemInfo): number {
    var _loc4_: any = undefined;
    var _loc3_: any = null;
    var _loc2_: number = -1;
    var _loc5_: any = this._bagdata.items;
    for (_loc4_ of $keys(this._bagdata.items)) {
      _loc3_ = $as(this._bagdata.items.get(_loc4_), InventoryItemInfo);
      if (param1.Place == _loc3_.Place) {
        _loc2_ = int(_loc4_);
        break;
      }
    }
    return _loc2_;
  }

  _cellsSort$PetBagListView(param1: any[]): void {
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
$class(PetBagListView, "bagAndInfo.bag.PetBagListView", {
  fields(this: PetBagListView) {
    this._allBagData ??= null;
    this._startIndex ??= 0;
    this._stopIndex ??= 0;
    this._pageBtn ??= null;
  },
  describe: "v:_startIndex:int;v:_stopIndex:int",
});
