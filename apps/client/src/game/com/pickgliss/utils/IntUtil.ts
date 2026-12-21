// Gerado de `com/pickgliss/utils/IntUtil.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";

export class IntUtil {
  static hexChars: string = "0123456789abcdef";

  constructor() {
    $init(this);
  }

  static rol(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    return param1 << param2 | param1 >>> 32 - param2;
  }

  static ror(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: number = 32 - param2;
    return uint(param1 << _loc3_ | param1 >>> 32 - _loc3_);
  }

  static toHex(param1: number, param2: boolean = false): string {
    param1 |= 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc3_: string = "";
    if (param2) {
      _loc4_ = 0;
      while (_loc4_ < 4) {
        _loc3_ += IntUtil.hexChars.charAt(param1 >> (3 - _loc4_) * 8 + 4 & 15) + IntUtil.hexChars.charAt(param1 >> (3 - _loc4_) * 8 & 15);
        _loc4_++;
      }
    }
    else {
      _loc5_ = 0;
      while (_loc5_ < 4) {
        _loc3_ += IntUtil.hexChars.charAt(param1 >> _loc5_ * 8 + 4 & 15) + IntUtil.hexChars.charAt(param1 >> _loc5_ * 8 & 15);
        _loc5_++;
      }
    }
    return _loc3_;
  }

}
$class(IntUtil, "com.pickgliss.utils.IntUtil");
