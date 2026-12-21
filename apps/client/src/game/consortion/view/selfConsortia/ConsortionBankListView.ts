// Gerado de `consortion/view/selfConsortia/ConsortionBankListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m } from "@ddt/flash/as3";
import { BagListView } from "../../../bagAndInfo/bag/BagListView";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { InteractiveEvent } from "../../../com/pickgliss/events/InteractiveEvent";
import { CellEvent } from "../../../ddt/events/CellEvent";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { CellFactory } from "../../../bagAndInfo/cell/CellFactory";
import { DoubleClickManager } from "../../../com/pickgliss/utils/DoubleClickManager";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class ConsortionBankListView extends BagListView {
  declare _bankLevel: number;

  static MAX_LINE_NUM: number = 10;

  constructor(param1: number, param2: number = 0) {
    param1 |= 0; param2 |= 0;
    super(param1, ConsortionBankListView.MAX_LINE_NUM);
  }

  upLevel(param1: number): void {
    param1 |= 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: BagCell = null;
    if (param1 == this._bankLevel) {
      return;
    }
    var _loc2_: number = this._bankLevel;
    while (_loc2_ < param1) {
      _loc3_ = 0;
      while (_loc3_ < ConsortionBankListView.MAX_LINE_NUM) {
        _loc4_ = _loc2_ * ConsortionBankListView.MAX_LINE_NUM + _loc3_;
        _loc5_ = $as(this._cells.get(_loc4_), BagCell);
        _loc5_.grayFilters = false;
        _loc5_.mouseEnabled = true;
        _loc3_++;
      }
      _loc2_++;
    }
    this._bankLevel = param1;
  }

  __doubleClickHandler(param1: InteractiveEvent): void {
    if (($as(param1.currentTarget, BagCell)).info != null) {
      this.dispatchEvent(new CellEvent(CellEvent.DOUBLE_CLICK, param1.currentTarget));
    }
  }

  __clickHandler(param1: InteractiveEvent): void {
    if (param1.currentTarget) {
      this.dispatchEvent(new CellEvent(CellEvent.ITEM_CLICK, param1.currentTarget, false, false));
    }
  }

  __resultHandler(param1: MouseEvent): void {
  }

  createCells(): void {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: BagCell = null;
    this._cells = new Dictionary();
    var _loc1_: number = 0;
    while (_loc1_ < ConsortionBankListView.MAX_LINE_NUM) {
      _loc2_ = 0;
      while (_loc2_ < ConsortionBankListView.MAX_LINE_NUM) {
        _loc3_ = _loc1_ * ConsortionBankListView.MAX_LINE_NUM + _loc2_;
        _loc4_ = $as(CellFactory.instance.createBagCell(_loc3_), BagCell);
        this.addChild(_loc4_);
        _loc4_.bagType = this._bagType;
        _loc4_.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
        _loc4_.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
        DoubleClickManager.Instance.enableDoubleClick(_loc4_);
        _loc4_.addEventListener(CellEvent.LOCK_CHANGED, $m(this, "__cellChanged"));
        this._cells.set(_loc4_.place, _loc4_);
        if (this._bankLevel <= _loc1_) {
          _loc4_.grayFilters = true;
          _loc4_.mouseEnabled = false;
        }
        _loc2_++;
      }
      _loc1_++;
    }
  }

  checkConsortiaStoreCell(): number {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: BagCell = null;
    if (this._bankLevel == 0) {
      return 1;
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._bankLevel) {
      _loc2_ = 0;
      while (_loc2_ < ConsortionBankListView.MAX_LINE_NUM) {
        _loc3_ = _loc1_ * ConsortionBankListView.MAX_LINE_NUM + _loc2_;
        _loc4_ = $as(this._cells.get(_loc3_), BagCell);
        if (!_loc4_.info) {
          return 0;
        }
        _loc2_++;
      }
      _loc1_++;
    }
    if (this._bankLevel == ConsortionBankListView.MAX_LINE_NUM) {
      return 2;
    }
    return 3;
  }

  dispose(): void {
    var _loc1_: BagCell = null;
    for (_loc1_ of $each(this._cells)) {
      _loc1_.removeEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
      _loc1_.removeEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
      _loc1_.removeEventListener(CellEvent.LOCK_CHANGED, $m(this, "__cellChanged"));
    }
    super.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionBankListView, "consortion.view.selfConsortia.ConsortionBankListView", {
  fields(this: ConsortionBankListView) {
    this._bankLevel ??= 0;
  },
});
