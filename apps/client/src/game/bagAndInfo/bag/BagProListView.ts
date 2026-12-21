// Gerado de `bagAndInfo/bag/BagProListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import { SoundManager } from "../../ddt/manager/SoundManager";
import { CellEvent } from "../../ddt/events/CellEvent";
import { DragEffect } from "../cell/DragEffect";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { DragManager } from "../../ddt/manager/DragManager";
import { BaseCell } from "../cell/BaseCell";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BagPageButton } from "./BagPageButton";
import type { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class BagProListView extends BagListView {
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
    BagAndInfoManager.Instance.addEventListener("bagpage", $m(this, "__pageChange"));
  }

  initPageBtn(): void {
    this._pageUpBtn = ComponentFactory.Instance.creatComponentByStylename("core.bag.upBtn");
    this._pageUpBtn.addEventListener("click", $m(this, "__onPageChange"));
    this._pageDownBtn = ComponentFactory.Instance.creatComponentByStylename("core.bag.downBtn");
    this._pageDownBtn.addEventListener("click", $m(this, "__onPageChange"));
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

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (($as(param1.currentTarget, BagCell)).info != null) {
      SoundManager.instance.play("008");
      this.dispatchEvent(new CellEvent("doubleclick", param1.currentTarget));
    }
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (($as(param1.currentTarget, BagCell)).info != null) {
      this.dispatchEvent(new CellEvent("itemclick", param1.currentTarget, false, false, param1.ctrlKey));
    }
  }

  __pageChange(param1: CellEvent): void {
    var _loc2_: DragEffect = $as(param1.data, DragEffect);
    if (!($is(_loc2_.data, InventoryItemInfo)) || _loc2_.data.BagType != 1) {
      return;
    }
    DragManager.startDrag(_loc2_.source.getSource(), _loc2_.data, ($as(_loc2_.source, BaseCell)).createDragImg(), this.stage.mouseX, this.stage.mouseY, "move", false);
    this.__onPageChange(null);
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

  dispose(): void {
    BagAndInfoManager.Instance.removeEventListener("bagpage", $m(this, "__pageChange"));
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
$class(BagProListView, "bagAndInfo.bag.BagProListView", {
  fields(this: BagProListView) {
    this._startIndex ??= 0;
    this._stopIndex ??= 0;
    this._pageUpBtn ??= null;
    this._pageDownBtn ??= null;
  },
  describe: "v:_startIndex:int;v:_stopIndex:int",
});
