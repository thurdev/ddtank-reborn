// Gerado de `road7th/data/StringObject.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";

export class StringObject {
  declare _data: string;

  constructor(param1: string = "") {
    $init(this);
    this._data = param1;
  }

  get isBoolean(): boolean {
    var _loc1_: string = this._data.toLowerCase();
    return this._data == "true" || this._data == "false";
  }

  get isInt(): boolean {
    var _loc1_: RegExp = /^-?\d+$/;
    return _loc1_.test(this._data);
  }

  getBoolean(): boolean {
    if ("true" == this._data || "True" == this._data) {
      return true;
    }
    if ("false" == this._data || "False" == this._data) {
      return false;
    }
    if ("" == this._data) {
      return false;
    }
    return true;
  }

  getInt(): number {
    return int(this._data);
  }

  getNumber(): number {
    return Number(this._data);
  }

}
$class(StringObject, "road7th.data.StringObject", {
  fields(this: StringObject) {
    this._data ??= null;
  },
  describe: "a:isBoolean:Boolean:readonly;a:isInt:Boolean:readonly",
});
