// Gerado de `com/pickgliss/utils/ArrayUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";

export class ArrayUtils {
  constructor() {
    $init(this);
  }

  static each(param1: any[], param2: Function): void {
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      param2(param1[_loc3_]);
      _loc3_++;
    }
  }

  static setSize(param1: any[], param2: number): void {
    param2 |= 0;
    if (param2 < 0) {
      param2 = 0;
    }
    if (param2 == param1.length) {
      return;
    }
    if (param2 > param1.length) {
      param1[param2 - 1] = undefined;
    }
    else {
      param1.splice(param2);
    }
  }

  static removeFromArray(param1: any[], param2: any): number {
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      if (param1[_loc3_] == param2) {
        param1.splice(_loc3_, 1);
        return _loc3_;
      }
      _loc3_++;
    }
    return -1;
  }

  static removeAllFromArray(param1: any[], param2: any): void {
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      if (param1[_loc3_] == param2) {
        param1.splice(_loc3_, 1);
        _loc3_--;
      }
      _loc3_++;
    }
  }

  static removeAllBehindSomeIndex(param1: any[], param2: number): void {
    param2 |= 0;
    if (param2 <= 0) {
      param1.splice(0, param1.length);
      return;
    }
    var _loc3_: number = param1.length;
    var _loc4_: number = param2 + 1;
    while (_loc4_ < _loc3_) {
      param1.pop();
      _loc4_++;
    }
  }

  static indexInArray(param1: any[], param2: any): number {
    var _loc3_: number = 0;
    while (_loc3_ < param1.length) {
      if (param1[_loc3_] == param2) {
        return _loc3_;
      }
      _loc3_++;
    }
    return -1;
  }

  static cloneArray(param1: any[]): any[] {
    return param1.concat();
  }

  static swapItems(param1: any[], param2: any, param3: any): void {
    var _loc6_: any = null;
    var _loc4_: number = param1.indexOf(param2);
    var _loc5_: number = param1.indexOf(param3);
    if (_loc4_ != -1 && _loc5_ != -1) {
      _loc6_ = param1[_loc5_];
      param1[_loc5_] = param1[_loc4_];
      param1[_loc4_] = _loc6_;
    }
  }

  static disorder(param1: any[]): void {
    var _loc3_: number = 0;
    var _loc4_: any = undefined;
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      _loc3_ = int(Math.random() * 10000 % param1.length);
      _loc4_ = param1[_loc2_];
      param1[_loc2_] = param1[_loc3_];
      param1[_loc3_] = _loc4_;
      _loc2_++;
    }
  }

}
$class(ArrayUtils, "com.pickgliss.utils.ArrayUtils");
