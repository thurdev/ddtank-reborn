// Gerado de `deng/utils/ChecksumUtil.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics, uint } from "@ddt/flash/as3";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class ChecksumUtil {
  declare static crcTable: any[];

  constructor() {
    $init(this);
  }

  static makeCRCTable(): any[] {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc1_: any[] = [];
    _loc2_ = 0;
    while (_loc2_ < 256) {
      _loc4_ = _loc2_;
      _loc3_ = 0;
      while (_loc3_ < 8) {
        if (_loc4_ & 1) {
          _loc4_ = uint(3988292384 ^ _loc4_ >>> 1);
        }
        else {
          _loc4_ >>>= 1;
        }
        _loc3_++;
      }
      _loc1_.push(_loc4_);
      _loc2_++;
    }
    return _loc1_;
  }

  static CRC32(param1: ByteArray, param2: number = 0, param3: number = 0): number {
    param2 >>>= 0; param3 >>>= 0;
    var _loc4_: number = 0;
    if (param2 >= param1.length) {
      param2 = param1.length;
    }
    if (param3 == 0) {
      param3 = uint(param1.length - param2);
    }
    if (param3 + param2 > param1.length) {
      param3 = uint(param1.length - param2);
    }
    var _loc5_: number = uint(4294967295);
    _loc4_ = param2;
    while (_loc4_ < param3) {
      _loc5_ = uint(uint(ChecksumUtil.crcTable[(_loc5_ ^ param1.$get(_loc4_)) & 255]) ^ _loc5_ >>> 8);
      _loc4_++;
    }
    return uint(_loc5_ ^ 4294967295);
  }

  static Adler32(param1: ByteArray, param2: number = 0, param3: number = 0): number {
    param2 >>>= 0; param3 >>>= 0;
    if (param2 >= param1.length) {
      param2 = param1.length;
    }
    if (param3 == 0) {
      param3 = uint(param1.length - param2);
    }
    if (param3 + param2 > param1.length) {
      param3 = uint(param1.length - param2);
    }
    var _loc4_: number = param2;
    var _loc5_: number = 1;
    var _loc6_: number = 0;
    while (_loc4_ < param2 + param3) {
      _loc5_ = uint((_loc5_ + param1.$get(_loc4_)) % 65521);
      _loc6_ = uint((_loc5_ + _loc6_) % 65521);
      _loc4_++;
    }
    return uint(_loc6_ << 16 | _loc5_);
  }

}
$class(ChecksumUtil, "deng.utils.ChecksumUtil");
$statics(ChecksumUtil, ["crcTable"], () => {
  ChecksumUtil.crcTable = ChecksumUtil.makeCRCTable();
});
