// Gerado de `com/wirelust/as3zlib/Adler32.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class Adler32 {
  static BASE: number = 65521;
  static NMAX: number = 5552;

  constructor() {
    $init(this);
  }

  adler32(param1: number, param2: ByteArray, param3: number, param4: number): number {
    param1 = +param1; param3 |= 0; param4 |= 0;
    var _loc7_: number = 0;
    if (param2 == null) {
      return 1;
    }
    var _loc5_: number = param1 & 65535;
    var _loc6_: number = param1 >> 16 & 65535;
    while (param4 > 0) {
      _loc7_ = param4 < Adler32.NMAX ? int(int(param4)) : int(int(Adler32.NMAX));
      param4 -= _loc7_;
      while (_loc7_ >= 16) {
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc5_ += param2.$get(param3++) & 255;
        _loc6_ += _loc5_;
        _loc7_ -= 16;
      }
      if (_loc7_ != 0) {
        do {
          _loc5_ += param2.$get(param3++) & 255;
          _loc6_ += _loc5_;
        }
        while (--_loc7_ != 0);
      }
      _loc5_ %= Adler32.BASE;
      _loc6_ %= Adler32.BASE;
    }
    return _loc6_ << 16 | _loc5_;
  }

}
$class(Adler32, "com.wirelust.as3zlib.Adler32");
