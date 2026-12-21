// Gerado de `org/aswing/util/ASWingVector.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $sort, $class, $init, int } from "@ddt/flash/as3";
import { List } from "./List";

export class ASWingVector {
  declare _elements: any[];

  static readonly CASEINSENSITIVE: number = 1;
  static readonly DESCENDING: number = 2;
  static readonly UNIQUESORT: number = 4;
  static readonly RETURNINDEXEDARRAY: number = 8;
  static readonly NUMERIC: number = 16;

  constructor() {
    $init(this);
    this._elements = new Array();
  }

  each(param1: Function): void {
    var _loc2_: number = 0;
    while (_loc2_ < this._elements.length) {
      param1(this._elements[_loc2_]);
      _loc2_++;
    }
  }

  eachWithout(param1: any, param2: Function): void {
    var _loc3_: number = 0;
    while (_loc3_ < this._elements.length) {
      if (this._elements[_loc3_] != param1) {
        param2(this._elements[_loc3_]);
      }
      _loc3_++;
    }
  }

  get(param1: number): any {
    param1 |= 0;
    return this._elements[param1];
  }

  elementAt(param1: number): any {
    param1 |= 0;
    return this.get(param1);
  }

  append(param1: any, param2: number = -1): void {
    param2 |= 0;
    if (param2 == -1) {
      this._elements.push(param1);
    }
    else {
      this._elements.splice(param2, 0, param1);
    }
  }

  appendAll(param1: any[], param2: number = -1): void {
    param2 |= 0;
    var _loc3_: any[] = null;
    if (param1 == null || param1.length <= 0) {
      return;
    }
    if (param2 == -1 || param2 == this._elements.length) {
      this._elements = this._elements.concat(param1);
    }
    else if (param2 == 0) {
      this._elements = param1.concat(this._elements);
    }
    else {
      _loc3_ = this._elements.splice(param2);
      this._elements = this._elements.concat(param1);
      this._elements = this._elements.concat(_loc3_);
    }
  }

  replaceAt(param1: number, param2: any): any {
    param1 |= 0;
    var _loc3_: any = null;
    if (param1 < 0 || param1 >= this.size()) {
      return null;
    }
    _loc3_ = this._elements[param1];
    this._elements[param1] = param2;
    return _loc3_;
  }

  removeAt(param1: number): any {
    param1 |= 0;
    var _loc2_: any = null;
    if (param1 < 0 || param1 >= this.size()) {
      return null;
    }
    _loc2_ = this._elements[param1];
    this._elements.splice(param1, 1);
    return _loc2_;
  }

  remove(param1: any): any {
    var _loc2_: number = this.indexOf(param1);
    if (_loc2_ >= 0) {
      return this.removeAt(_loc2_);
    }
    return null;
  }

  removeRange(param1: number, param2: number): any[] {
    param1 |= 0; param2 |= 0;
    param1 = int(Math.max(0, param1));
    param2 = int(Math.min(param2, this._elements.length - 1));
    if (param1 > param2) {
      return [];
    }
    return this._elements.splice(param1, param2 - param1 + 1);
  }

  indexOf(param1: any): number {
    var _loc2_: number = 0;
    while (_loc2_ < this._elements.length) {
      if (this._elements[_loc2_] === param1) {
        return _loc2_;
      }
      _loc2_++;
    }
    return -1;
  }

  appendList(param1: List, param2: number = -1): void {
    param2 |= 0;
    this.appendAll(param1.toArray(), param2);
  }

  pop(): any {
    if (this.size() > 0) {
      return this._elements.pop();
    }
    return null;
  }

  shift(): any {
    if (this.size() > 0) {
      return this._elements.shift();
    }
    return undefined;
  }

  lastIndexOf(param1: any): number {
    var _loc2_: number = this._elements.length - 1;
    while (_loc2_ >= 0) {
      if (this._elements[_loc2_] === param1) {
        return _loc2_;
      }
      _loc2_--;
    }
    return -1;
  }

  contains(param1: any): boolean {
    return this.indexOf(param1) >= 0;
  }

  first(): any {
    return this._elements[0];
  }

  last(): any {
    return this._elements[this._elements.length - 1];
  }

  size(): number {
    return this._elements.length;
  }

  setElementAt(param1: number, param2: any): void {
    param1 |= 0;
    this.replaceAt(param1, param2);
  }

  getSize(): number {
    return this.size();
  }

  clear(): void {
    if (!this.isEmpty()) {
      this._elements.splice(0);
      this._elements = new Array();
    }
  }

  clone(): ASWingVector {
    var _loc1_: ASWingVector = new ASWingVector();
    var _loc2_: number = 0;
    while (_loc2_ < this._elements.length) {
      _loc1_.append(this._elements[_loc2_]);
      _loc2_++;
    }
    return _loc1_;
  }

  isEmpty(): boolean {
    if (this._elements.length > 0) {
      return false;
    }
    return true;
  }

  toArray(): any[] {
    return this._elements.concat();
  }

  subArray(param1: number, param2: number): any[] {
    param1 |= 0; param2 |= 0;
    return this._elements.slice(param1, Math.min(param1 + param2, this.size()));
  }

  sort(param1: any, param2: number): any[] {
    param2 |= 0;
    return $sort(this._elements, param1, param2);
  }

  sortOn(param1: any, param2: number): any[] {
    param2 |= 0;
    return this._elements.sortOn(param1, param2);
  }

  toString(): string {
    return "Vector : " + this._elements.toString();
  }

}
$class(ASWingVector, "org.aswing.util.ASWingVector", {
  implements: [List],
  fields(this: ASWingVector) {
    this._elements ??= null;
  },
});
