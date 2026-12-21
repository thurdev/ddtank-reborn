// Gerado de `auctionHouse/view/AuctionBagListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $keys, $m, $pre } from "@ddt/flash/as3";
import { BagListView } from "../../bagAndInfo/bag/BagListView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BagCell } from "../../bagAndInfo/cell/BagCell";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { CellEvent } from "../../ddt/events/CellEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BagPageButton } from "../../bagAndInfo/bag/BagPageButton";
import type { BagInfo } from "../../ddt/data/BagInfo";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import type { BagEvent } from "../../ddt/events/BagEvent";

export class AuctionBagListView extends BagListView {
  declare _startIndex: number;
  declare _stopIndex: number;
  declare _pageUpBtn: BagPageButton;
  declare _pageDownBtn: BagPageButton;

  constructor(param1: number, param2: number = 31, param3: number = 80, param4: number = 7, param5: number = 1) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    var $pre__startIndex: number = 0;
    $pre__startIndex = param2;
    var $pre__stopIndex: number = 0;
    $pre__stopIndex = param3;
    super(...$pre(new.target, { "_startIndex": $pre__startIndex, "_stopIndex": $pre__stopIndex }, [param1, param4]) as [any, any]);
    this._page = param5;
    this.initPageBtn();
  }

  initPageBtn(): void {
    this._pageUpBtn = ComponentFactory.Instance.creatComponentByStylename("core.bag.upBtn");
    this._pageUpBtn.addEventListener("click", $m(this, "__onPageChange"));
    this._pageDownBtn = ComponentFactory.Instance.creatComponentByStylename("core.bag.downBtn");
    this._pageDownBtn.addEventListener("click", $m(this, "__onPageChange"));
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
      if (this._cells.get(_loc3_) != null && this._bagdata.items.get(_loc3_).IsBinds == false && this._bagdata.items.get(_loc3_).TemplateID != 112262 && this._bagdata.items.get(_loc3_).TemplateID != 112323) {
        this._cells.get(_loc3_).info = this._bagdata.items.get(_loc3_);
        _loc2_.push(this._cells.get(_loc3_));
      }
    }
    this._bagdata.addEventListener("update", $m(this, "__updateGoods"));
    this._cellsSort$AuctionBagListView(_loc2_);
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

  __onPageChange(param1: MouseEvent): void {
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

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (($as(param1.currentTarget, BagCell)).info != null) {
      this.dispatchEvent(new CellEvent("doubleclick", param1.currentTarget));
    }
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (param1.currentTarget) {
      this.dispatchEvent(new CellEvent("itemclick", param1.currentTarget, false, false));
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

  _cellsSort$AuctionBagListView(param1: any[]): void {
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
    if (this._pageUpBtn) {
      this._pageUpBtn.removeEventListener("click", $m(this, "__onPageChange"));
      ObjectUtils.disposeObject(this._pageUpBtn);
      this._pageUpBtn = null;
    }
    if (this._pageDownBtn) {
      this._pageDownBtn.removeEventListener("click", $m(this, "__onPageChange"));
      ObjectUtils.disposeObject(this._pageDownBtn);
      this._pageDownBtn = null;
    }
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionBagListView, "auctionHouse.view.AuctionBagListView", {
  fields(this: AuctionBagListView) {
    this._startIndex ??= 0;
    this._stopIndex ??= 0;
    this._pageUpBtn ??= null;
    this._pageDownBtn ??= null;
  },
  describe: "v:_startIndex:int;v:_stopIndex:int",
});
