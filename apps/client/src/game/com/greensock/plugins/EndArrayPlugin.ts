// Gerado de `com/greensock/plugins/EndArrayPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $is } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import type { TweenLite } from "../TweenLite";

export class EndArrayPlugin extends TweenPlugin {
  declare _a: any[];
  declare _info: any[];

  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "endArray";
    this.overwriteProps = ["endArray"];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    if (!($is(param1, "Array")) || !($is(param2, "Array"))) {
      return false;
    }
    this.init($as(param1, "Array"), param2);
    return true;
  }

  init(param1: any[], param2: any[]): void {
    this._a = param1;
    var _loc3_: number = param2.length;
    while (_loc3_--) {
      if (param1[_loc3_] != param2[_loc3_] && param1[_loc3_] != null) {
        this._info[this._info.length] = new ArrayTweenInfo(_loc3_, this._a[_loc3_], param2[_loc3_] - this._a[_loc3_]);
      }
    }
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    var _loc3_: ArrayTweenInfo = null;
    var _loc4_: number = NaN;
    var _loc2_: number = this._info.length;
    if (this.round) {
      while (_loc2_--) {
        _loc3_ = this._info[_loc2_];
        _loc4_ = _loc3_.start + _loc3_.change * param1;
        if (_loc4_ > 0) {
          this._a[_loc3_.index] = _loc4_ + 0.5 >> 0;
        }
        else {
          this._a[_loc3_.index] = _loc4_ - 0.5 >> 0;
        }
      }
    }
    else {
      while (_loc2_--) {
        _loc3_ = this._info[_loc2_];
        this._a[_loc3_.index] = _loc3_.start + _loc3_.change * param1;
      }
    }
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(EndArrayPlugin, "com.greensock.plugins.EndArrayPlugin", {
  fields(this: EndArrayPlugin) {
    this._a ??= null;
    this._info ??= null;
    this._info = [];
  },
  describe: "a:changeFactor:Number:writeonly",
});

class ArrayTweenInfo {
  declare index: number;
  declare start: number;
  declare change: number;

  constructor(param1: number, param2: number, param3: number) {
    param1 >>>= 0; param2 = +param2; param3 = +param3;
    $init(this);
    this.index = param1;
    this.start = param2;
    this.change = param3;
  }

}
$class(ArrayTweenInfo, "com.greensock.plugins.ArrayTweenInfo", {
  fields(this: ArrayTweenInfo) {
    this.index ??= 0;
    this.start ??= NaN;
    this.change ??= NaN;
  },
  describe: "v:index:uint;v:start:Number;v:change:Number",
});
