// Gerado de `com/pickgliss/ui/controls/list/VectorListModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $sort, $class, int } from "@ddt/flash/as3";
import { BaseListModel } from "./BaseListModel";
import { IListData } from "../../../utils/IListData";
import { IMutableListModel } from "./IMutableListModel";
import type { INotSameHeightListCellData } from "../cell/INotSameHeightListCellData";

export class VectorListModel extends BaseListModel {
  declare _elements: any[];

  static readonly CASEINSENSITIVE: number = 1;
  static readonly DESCENDING: number = 2;
  static readonly NUMERIC: number = 16;
  static readonly RETURNINDEXEDARRAY: number = 8;
  static readonly UNIQUESORT: number = 4;

  constructor(param1: any[] = null) {
    super();
    if (param1 != null) {
      this._elements = param1.concat();
    }
    else {
      this._elements = new Array();
    }
  }

  append(param1: any, param2: number = -1): void {
    param2 |= 0;
    if (param2 == -1) {
      param2 = this._elements.length;
      this._elements.push(param1);
    }
    else {
      this._elements.splice(param2, 0, param1);
    }
    this.fireIntervalAdded(this, param2, param2);
  }

  appendAll(param1: any[], param2: number = -1): void {
    param2 |= 0;
    var _loc3_: any[] = null;
    if (param1 == null || param1.length <= 0) {
      return;
    }
    if (param2 == -1) {
      param2 = this._elements.length;
    }
    if (param2 == 0) {
      this._elements = param1.concat(this._elements);
    }
    else if (param2 == this._elements.length) {
      this._elements = this._elements.concat(param1);
    }
    else {
      _loc3_ = this._elements.splice(param2);
      this._elements = this._elements.concat(param1);
      this._elements = this._elements.concat(_loc3_);
    }
    this.fireIntervalAdded(this, param2, param2 + param1.length - 1);
  }

  appendList(param1: IListData, param2: number = -1): void {
    param2 |= 0;
    this.appendAll(param1.toArray(), param2);
  }

  clear(): void {
    var _loc2_: any[] = null;
    var _loc1_: number = this.size() - 1;
    if (_loc1_ >= 0) {
      _loc2_ = this.toArray();
      this._elements.splice(0);
      this.fireIntervalRemoved(this, 0, _loc1_, _loc2_);
    }
  }

  contains(param1: any): boolean {
    return this.indexOf(param1) >= 0;
  }

  first(): any {
    return this._elements[0];
  }

  get(param1: number): any {
    param1 |= 0;
    return this._elements[param1];
  }

  getElementAt(param1: number): any {
    param1 |= 0;
    return this._elements[param1];
  }

  getSize(): number {
    return this.size();
  }

  indexOf(param1: any): number {
    var _loc2_: number = 0;
    while (_loc2_ < this._elements.length) {
      if (this._elements[_loc2_] == param1) {
        return _loc2_;
      }
      _loc2_++;
    }
    return -1;
  }

  insertElementAt(param1: any, param2: number): void {
    param2 |= 0;
    this.append(param1, param2);
  }

  isEmpty(): boolean {
    return this._elements.length <= 0;
  }

  last(): any {
    return this._elements[this._elements.length - 1];
  }

  pop(): any {
    if (this.size() > 0) {
      return this.removeAt(this.size() - 1);
    }
    return null;
  }

  remove(param1: any): any {
    var _loc2_: number = this.indexOf(param1);
    if (_loc2_ >= 0) {
      return this.removeAt(_loc2_);
    }
    return null;
  }

  removeAt(param1: number): any {
    param1 |= 0;
    if (param1 < 0 || param1 >= this.size()) {
      return null;
    }
    var _loc2_: any = this._elements[param1];
    this._elements.splice(param1, 1);
    this.fireIntervalRemoved(this, param1, param1, [_loc2_]);
    return _loc2_;
  }

  removeElementAt(param1: number): void {
    param1 |= 0;
    this.removeAt(param1);
  }

  removeRange(param1: number, param2: number): any[] {
    param1 |= 0; param2 |= 0;
    var _loc3_: any[] = null;
    if (this._elements.length > 0) {
      param1 = int(Math.max(0, param1));
      param2 = int(Math.min(param2, this._elements.length - 1));
      if (param1 > param2) {
        return [];
      }
      _loc3_ = this._elements.splice(param1, param2 - param1 + 1);
      this.fireIntervalRemoved(this, param1, param2, _loc3_);
      return _loc3_;
    }
    return [];
  }

  replaceAt(param1: number, param2: any): any {
    param1 |= 0;
    if (param1 < 0 || param1 >= this.size()) {
      return null;
    }
    var _loc3_: any = this._elements[param1];
    this._elements[param1] = param2;
    this.fireContentsChanged(this, param1, param1, [_loc3_]);
    return _loc3_;
  }

  shift(): any {
    if (this.size() > 0) {
      return this.removeAt(0);
    }
    return null;
  }

  size(): number {
    return this._elements.length;
  }

  sort(param1: any, param2: number): any[] {
    param2 |= 0;
    var _loc3_: any[] = $sort(this._elements, param1, param2);
    this.fireContentsChanged(this, 0, this._elements.length - 1, []);
    return _loc3_;
  }

  sortOn(param1: any, param2: number): any[] {
    param2 |= 0;
    var _loc3_: any[] = this._elements.sortOn(param1, param2);
    this.fireContentsChanged(this, 0, this._elements.length - 1, []);
    return _loc3_;
  }

  subArray(param1: number, param2: number): any[] {
    param1 |= 0; param2 |= 0;
    if (this.size() == 0 || param2 <= 0) {
      return new Array();
    }
    return this._elements.slice(param1, Math.min(param1 + param2, this.size()));
  }

  toArray(): any[] {
    return this._elements.concat();
  }

  toString(): string {
    return "VectorListModel : " + this._elements.toString();
  }

  valueChanged(param1: any): void {
    this.valueChangedAt(this.indexOf(param1));
  }

  valueChangedAt(param1: number): void {
    param1 |= 0;
    if (param1 >= 0 && param1 < this._elements.length) {
      this.fireContentsChanged(this, param1, param1, []);
    }
  }

  valueChangedRange(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this.fireContentsChanged(this, param1, param2, []);
  }

  get elements(): any[] {
    return this._elements;
  }

  getCellPosFromIndex(param1: number): number {
    param1 |= 0;
    var _loc5_: INotSameHeightListCellData = null;
    var _loc2_: number = 0;
    var _loc3_: number = this.size();
    if (param1 > _loc3_) {
      param1 = _loc3_;
    }
    var _loc4_: number = 0;
    while (_loc4_ < param1) {
      if (_loc4_ == param1) {
        break;
      }
      _loc5_ = this.get(_loc4_);
      _loc2_ += _loc5_.getCellHeight();
      _loc4_++;
    }
    return _loc2_;
  }

  getAllCellHeight(): number {
    var _loc4_: INotSameHeightListCellData = null;
    var _loc1_: number = 0;
    var _loc2_: number = this.size();
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_) {
      _loc4_ = this.get(_loc3_);
      _loc1_ += _loc4_.getCellHeight();
      _loc3_++;
    }
    return _loc1_;
  }

  getStartIndexByPosY(param1: number): number {
    param1 = +param1;
    var _loc6_: INotSameHeightListCellData = null;
    var _loc2_: number = 0;
    var _loc3_: number = this.size();
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_) {
      _loc6_ = this.get(_loc5_);
      _loc4_ += _loc6_.getCellHeight();
      if (_loc4_ >= param1) {
        _loc2_ = _loc5_;
        break;
      }
      _loc5_++;
    }
    return _loc2_;
  }

}
$class(VectorListModel, "com.pickgliss.ui.controls.list.VectorListModel", {
  implements: [IMutableListModel, IListData],
  fields(this: VectorListModel) {
    this._elements ??= null;
  },
  describe: "a:elements:Array:readonly",
});
