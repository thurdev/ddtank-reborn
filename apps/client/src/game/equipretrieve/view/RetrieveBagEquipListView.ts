// Gerado de `equipretrieve/view/RetrieveBagEquipListView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $keys, $m, int } from "@ddt/flash/as3";
import { BagEquipListView } from "../../bagAndInfo/bag/BagEquipListView";
import { RetrieveBagcell } from "./RetrieveBagcell";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { InteractiveEvent } from "../../com/pickgliss/events/InteractiveEvent";
import { CellEvent } from "../../ddt/events/CellEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { DoubleClickManager } from "../../com/pickgliss/utils/DoubleClickManager";
import { BagInfo } from "../../ddt/data/BagInfo";
import { BagEvent } from "../../ddt/events/BagEvent";
import { ItemManager } from "../../ddt/manager/ItemManager";
import { Point } from "@ddt/flash/geom/Point";
import { RetrieveModel } from "../RetrieveModel";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { BagCell } from "../../bagAndInfo/cell/BagCell";

export class RetrieveBagEquipListView extends BagEquipListView {
  constructor(param1: number, param2: number = 31, param3: number = 80) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    super(param1, param2, param3);
  }

  createCells(): void {
    var _loc2_: RetrieveBagcell = null;
    this._cells = new Dictionary();
    this._cellMouseOverBg = ComponentFactory.Instance.creatBitmap("bagAndInfo.cell.bagCellOverBgAsset");
    var _loc1_: number = this._startIndex;
    while (_loc1_ < this._stopIndex) {
      _loc2_ = new RetrieveBagcell(_loc1_);
      _loc2_.mouseOverEffBoolean = false;
      this.addChild(_loc2_);
      _loc2_.addEventListener(InteractiveEvent.CLICK, $m(this, "__clickHandler"));
      _loc2_.addEventListener(InteractiveEvent.DOUBLE_CLICK, $m(this, "__doubleClickHandler"));
      _loc2_.addEventListener(CellEvent.DRAGSTOP, $m(this, "_stopDrag"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OVER, $m(this, "_cellOverEff"));
      _loc2_.addEventListener(MouseEvent.MOUSE_OUT, $m(this, "_cellOutEff"));
      DoubleClickManager.Instance.enableDoubleClick(_loc2_);
      _loc2_.bagType = this._bagType;
      _loc2_.addEventListener(CellEvent.LOCK_CHANGED, $m(this, "__cellChanged"));
      this._cells.set(_loc2_.place, _loc2_);
      this._cellVec.push(_loc2_);
      _loc1_++;
    }
  }

  _stopDrag(param1: CellEvent): void {
    this.dispatchEvent(new CellEvent(CellEvent.DRAGSTOP, param1.currentTarget));
  }

  setData(param1: BagInfo): void {
    var _loc3_: any = null;
    var _loc4_: number = 0;
    if (this._bagdata == param1) {
      return;
    }
    if (this._bagdata != null) {
      this._bagdata.removeEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
    }
    this._bagdata = param1;
    var _loc2_: any[] = new Array();
    for (_loc3_ of $keys(this._bagdata.items)) {
      if (this._cells.get(_loc3_) != null && this._bagdata.items.get(_loc3_) && ItemManager.Instance.getTemplateById(this._bagdata.items.get(_loc3_).TemplateID).CanRecycle != 0) {
        _loc4_ = int(this._bagdata.items.get(_loc3_).StrengthenLevel);
        if (_loc4_ < 7) {
          this._cells.get(_loc3_).info = this._bagdata.items.get(_loc3_);
          _loc2_.push(this._cells.get(_loc3_));
        }
      }
    }
    this._bagdata.addEventListener(BagEvent.UPDATE, $m(this, "__updateGoods"));
    this._cellsSort$RetrieveBagEquipListView(_loc2_);
  }

  setCellInfo(param1: number, param2: InventoryItemInfo): void {
    param1 |= 0;
    var _loc3_: number = 0;
    if (param1 >= this._startIndex && param1 < this._stopIndex) {
      if (param2 == null) {
        this._cells.get(String(param1)).info = null;
        return;
      }
      _loc3_ = param2.StrengthenLevel;
      if (param2.Count > 0 && ItemManager.Instance.getTemplateById(param2.TemplateID).CanRecycle != 0 && _loc3_ < 7) {
        this._cells.get(String(param1)).info = param2;
      }
      else {
        this._cells.get(String(param1)).info = null;
      }
    }
  }

  _cellsSort$RetrieveBagEquipListView(param1: any[]): void {
    var _loc2_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: BagCell = null;
    _loc2_ = 0;
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    _loc5_ = 0;
    _loc6_ = null;
    if (param1.length <= 0) {
      return;
    }
    _loc2_ = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = Number(param1[_loc2_].x);
      _loc4_ = Number(param1[_loc2_].y);
      _loc5_ = this._cellVec.indexOf(param1[_loc2_]);
      _loc6_ = this._cellVec[_loc2_];
      param1[_loc2_].x = _loc6_.x;
      param1[_loc2_].y = _loc6_.y;
      _loc6_.x = _loc3_;
      _loc6_.y = _loc4_;
      this._cellVec[_loc2_] = param1[_loc2_];
      this._cellVec[_loc5_] = $as(_loc6_, RetrieveBagcell);
      _loc2_++;
    }
  }

  returnNullPoint(param1: number, param2: number): any {
    param1 = +param1; param2 = +param2;
    var _loc3_: Point = new Point(0, 0);
    var _loc4_: any = new Object();
    var _loc5_: number = this._startIndex;
    while (_loc5_ < this._stopIndex) {
      if (this._bagdata.items.get(_loc5_) == null) {
        _loc3_.x = this.localToGlobal(new Point(this._cells.get(_loc5_).x, this._cells.get(_loc5_).y)).x;
        _loc3_.y = this.localToGlobal(new Point(this._cells.get(_loc5_).x, this._cells.get(_loc5_).y)).y;
        _loc4_.point = _loc3_;
        _loc4_.bagType = BagInfo.EQUIPBAG;
        _loc4_.place = _loc5_;
        _loc4_.cell = this._cells.get(_loc5_);
        return _loc4_;
      }
      _loc5_++;
    }
    _loc3_.x = RetrieveModel.EmailX;
    _loc3_.y = RetrieveModel.EmailY;
    _loc4_.point = _loc3_;
    _loc4_.bagType = BagInfo.EQUIPBAG;
    _loc4_.place = _loc5_;
    _loc4_.cell = this._cells.get(_loc5_);
    RetrieveModel.Instance.isFull = true;
    return _loc4_;
  }

}
$class(RetrieveBagEquipListView, "equipretrieve.view.RetrieveBagEquipListView");
