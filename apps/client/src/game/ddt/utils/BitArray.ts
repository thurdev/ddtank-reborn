// Gerado de `ddt/utils/BitArray.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int, uint } from "@ddt/flash/as3";
import { ByteArray } from "@ddt/flash/utils/ByteArray";

export class BitArray extends ByteArray {
  constructor() {
    super();
    $init(this);
  }

  setBit(param1: number, param2: boolean): boolean {
    param1 >>>= 0;
    var _loc3_: number = uint(param1 >> 3);
    var _loc4_: number = uint(param1 & 7);
    var _loc5_: number = uint(this.$get(_loc3_));
    _loc5_ |= 1 << _loc4_;
    this.$setAt(_loc3_, _loc5_);
    return true;
  }

  getBit(param1: number): boolean {
    param1 >>>= 0;
    var _loc2_: number = param1 >> 3;
    var _loc3_: number = param1 & 7;
    var _loc4_: number = int(this.$get(_loc2_));
    var _loc5_: number = uint(_loc4_ & 1 << _loc3_);
    if (_loc5_) {
      return true;
    }
    return false;
  }

  loadBinary(param1: string): void {
    var _loc2_: number = 0;
    while (_loc2_ < param1.length * 32) {
      this.setBit(_loc2_, Boolean(param1 && 1 >> _loc2_));
      _loc2_++;
    }
  }

  traceBinary(param1: number): string {
    param1 >>>= 0;
    var _loc2_: number = uint(param1 >> 3);
    var _loc3_: number = param1 & 7;
    var _loc4_: number = int(this.$get(_loc2_));
    var _loc5_: string = "";
    var _loc6_: number = 0;
    while (_loc6_ < 8) {
      if (_loc6_ == _loc3_) {
        if (_loc4_ & 1 << _loc6_) {
          _loc5_ += "[1]";
        }
        else {
          _loc5_ += "[0]";
        }
      }
      else if (_loc4_ & 1 << _loc6_) {
        _loc5_ += " 1 ";
      }
      else {
        _loc5_ += " 0 ";
      }
      _loc6_++;
    }
    return _loc5_;
  }

}
$class(BitArray, "ddt.utils.BitArray");
