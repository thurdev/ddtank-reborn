// Gerado de `com/wirelust/util/Cast.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";

export class Cast {
  constructor() {
    $init(this);
  }

  static toShort(param1: number): number {
    param1 |= 0;
    var _loc2_: number = param1 & 32767;
    var _loc3_: number = _loc2_;
    if (param1 >> 15 == 1) {
      _loc3_ = _loc2_ - 32768;
    }
    return int(_loc3_);
  }

  static toByte(param1: number): number {
    param1 |= 0;
    var _loc2_: number = param1 & 127;
    var _loc3_: number = _loc2_;
    var _loc4_: number = (param1 & 255) >> 7;
    if (_loc4_ == 1) {
      _loc3_ = _loc2_ - 128;
    }
    return int(_loc3_);
  }

}
$class(Cast, "com.wirelust.util.Cast");
