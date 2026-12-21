// Gerado de `road7th/data/DictionaryData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $keys, $m } from "@ddt/flash/as3";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryEvent } from "./DictionaryEvent";
import type { Event } from "@ddt/flash/events/Event";

export class DictionaryData extends Dictionary {
  [$dynamicKey: string]: any;
  declare _dispatcher: EventDispatcher;
  declare _array: any[];
  declare _fName: string;
  declare _value: any;

  constructor(param1: boolean = false) {
    super(param1);
    $init(this);
    this._dispatcher = new EventDispatcher(this);
    this._array = [];
  }

  get length(): number {
    return this._array.length;
  }

  get list(): any[] {
    return this._array;
  }

  filter(param1: string, param2: any): any[] {
    this._fName = param1;
    this._value = param2;
    return this._array.filter($m(this, "filterCallBack"));
  }

  filterCallBack(param1: any, param2: number, param3: any[]): boolean {
    param2 |= 0;
    return param1[this._fName] == this._value;
  }

  add(param1: any, param2: any): void {
    var _loc3_: any = null;
    var _loc4_: number = 0;
    if (this.get(param1) == null) {
      this.set(param1, param2);
      this._array.push(param2);
      this.dispatchEvent(new DictionaryEvent(DictionaryEvent.ADD, param2));
    }
    else {
      _loc3_ = this.get(param1);
      this.set(param1, param2);
      _loc4_ = this._array.indexOf(_loc3_);
      if (_loc4_ > -1) {
        this._array.splice(_loc4_, 1);
      }
      this._array.push(param2);
      this.dispatchEvent(new DictionaryEvent(DictionaryEvent.UPDATE, param2));
    }
  }

  hasKey(param1: any): boolean {
    return this.get(param1) != null;
  }

  remove(param1: any): void {
    var _loc3_: number = 0;
    var _loc2_: any = this.get(param1);
    if (_loc2_ != null) {
      this.set(param1, null);
      this.delete(param1);
      _loc3_ = this._array.indexOf(_loc2_);
      if (_loc3_ > -1) {
        this._array.splice(_loc3_, 1);
      }
      this.dispatchEvent(new DictionaryEvent(DictionaryEvent.REMOVE, _loc2_));
    }
  }

  setData(param1: DictionaryData): void {
    var _loc2_: any = null;
    this.cleardata();
    for (_loc2_ of $keys(param1)) {
      this.set(_loc2_, param1.get(_loc2_));
      this._array.push(param1.get(_loc2_));
    }
  }

  clear(): void {
    this.cleardata();
    this.dispatchEvent(new DictionaryEvent(DictionaryEvent.CLEAR));
  }

  slice(param1: number = 0, param2: number = 166777215): any[] {
    param1 |= 0; param2 |= 0;
    return this._array.slice(param1, param2);
  }

  concat(param1: any[]): any[] {
    return this._array.concat(param1);
  }

  cleardata(): void {
    var _loc2_: any = null;
    var _loc3_: string = null;
    var _loc1_: any[] = [];
    for (_loc2_ of $keys(this)) {
      _loc1_.push(_loc2_);
    }
    for (_loc3_ of $each(_loc1_)) {
      this.set(_loc3_, null);
      this.delete(_loc3_);
    }
    this._array = [];
  }

  addEventListener(param1: string, param2: Function, param3: boolean = false, param4: number = 0, param5: boolean = false): void {
    param4 |= 0;
    this._dispatcher.addEventListener(param1, param2, param3, param4, param5);
  }

  removeEventListener(param1: string, param2: Function, param3: boolean = false): void {
    this._dispatcher.removeEventListener(param1, param2, param3);
  }

  dispatchEvent(param1: Event): boolean {
    return this._dispatcher.dispatchEvent(param1);
  }

  hasEventListener(param1: string): boolean {
    return this._dispatcher.hasEventListener(param1);
  }

  willTrigger(param1: string): boolean {
    return this._dispatcher.willTrigger(param1);
  }

}
$class(DictionaryData, "road7th.data.DictionaryData", {
  fields(this: DictionaryData) {
    this._dispatcher ??= null;
    this._array ??= null;
    this._fName ??= null;
    this._value ??= null;
  },
  dynamic: true,
  describe: "a:length:int:readonly;a:list:Array:readonly",
});
