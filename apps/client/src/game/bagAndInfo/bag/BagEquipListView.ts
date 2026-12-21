// Gerado de `bagAndInfo/bag/BagEquipListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $is, $m, $pre } from "@ddt/flash/as3";
import { BagListView } from "./BagListView";
import { BagAndInfoManager } from "../BagAndInfoManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BagCell } from "../cell/BagCell";
import { CellFactory } from "../cell/CellFactory";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { CellEvent } from "../../ddt/events/CellEvent";
import { DragEffect } from "../cell/DragEffect";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { DragManager } from "../../ddt/manager/DragManager";
import { BaseCell } from "../cell/BaseCell";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BagPageButton } from "./BagPageButton";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";

export class BagEquipListView extends BagListView {
  declare _startIndex: number;
  declare _stopIndex: number;
  declare _pageUpBtn: BagPageButton;
  declare _pageDownBtn: BagPageButton;

  constructor(param1: number, param2: number = 31, param3: number = 127, param4: number = 7, param5: number = 1) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    var $pre__startIndex: number = 0;
    $pre__startIndex = param2;
    var $pre__stopIndex: number = 0;
    $pre__stopIndex = param3;
    super(...$pre(new.target, { "_startIndex": $pre__startIndex, "_stopIndex": $pre__stopIndex }, [param1, param4]) as [any, any]);
    this._page = param5;
    this.initPageBtn();
    BagAndInfoManager.Instance.addEventListener("bagpage", $m(this, "__pageChange"));
  }

  initPageBtn(): void {
    this._pageUpBtn = ComponentFactory.Instance.creatComponentByStylename("core.bag.upBtn");
    this._pageUpBtn.addEventListener("click", $m(this, "__onPageChange$BagEquipListView"));
    this._pageDownBtn = ComponentFactory.Instance.creatComponentByStylename("core.bag.downBtn");
    this._pageDownBtn.addEventListener("click", $m(this, "__onPageChange$BagEquipListView"));
  }

  createCells(): void {
    var _loc1_: number = 0;
    this._cells = new Dictionary();
    this._cellMouseOverBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverBgAsset");
    if (this._page == 2) {
      this.creatCell$BagEquipListView(79);
    }
    _loc1_ = this._startIndex;
    while (_loc1_ < this._stopIndex) {
      this.creatCell$BagEquipListView(_loc1_);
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

  creatCell$BagEquipListView(param1: number): void {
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

  __pageChange(param1: CellEvent): void {
    var _loc2_: DragEffect = $as(param1.data, DragEffect);
    if (!($is(_loc2_.data, InventoryItemInfo)) || _loc2_.data.BagType != 0) {
      return;
    }
    DragManager.startDrag(_loc2_.source.getSource(), _loc2_.data, ($as(_loc2_.source, BaseCell)).createDragImg(), this.stage.mouseX, this.stage.mouseY, "move", false);
    this.__onPageChange$BagEquipListView(null);
  }

  __onPageChange$BagEquipListView(param1: MouseEvent): void {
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

  __cellClick(param1: MouseEvent): void {
  }

  setCellInfo(param1: number, param2: InventoryItemInfo): void {
    param1 |= 0;
    if (this._page == 2 && param1 == 79) {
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
    else if (param1 >= this._startIndex && param1 < this._stopIndex) {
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

  dispose(): void {
    var _loc1_: any = undefined;
    BagAndInfoManager.Instance.removeEventListener("bagpage", $m(this, "__pageChange"));
    if (this._pageUpBtn) {
      this._pageUpBtn.removeEventListener("click", $m(this, "__onPageChange$BagEquipListView"));
      ObjectUtils.disposeObject(this._pageUpBtn);
      this._pageUpBtn = null;
    }
    if (this._pageDownBtn) {
      this._pageDownBtn.removeEventListener("click", $m(this, "__onPageChange$BagEquipListView"));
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
$class(BagEquipListView, "bagAndInfo.bag.BagEquipListView", {
  fields(this: BagEquipListView) {
    this._startIndex ??= 0;
    this._stopIndex ??= 0;
    this._pageUpBtn ??= null;
    this._pageDownBtn ??= null;
  },
  describe: "v:_startIndex:int;v:_stopIndex:int",
});
