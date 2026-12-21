// Gerado de `com/wirelust/as3zlib/System.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class System {
  constructor() {
    $init(this);
  }

  static arrayCopy(param1: any[], param2: number, param3: any[], param4: number, param5: number): void {
    param2 |= 0; param4 |= 0; param5 |= 0;
    var _loc6_: number = 0;
    while (_loc6_ < param5) {
      param3[param4 + _loc6_] = param1[param2 + _loc6_];
      _loc6_++;
    }
  }

  static byteArrayCopy(param1: ByteArray, param2: number, param3: ByteArray, param4: number, param5: number): void {
    param2 |= 0; param4 |= 0; param5 |= 0;
    var _loc6_: number = 0;
    while (_loc6_ < param5) {
      param3.$setAt(param4 + _loc6_, param1.$get(param2 + _loc6_));
      _loc6_++;
    }
  }

}
$class(System, "com.wirelust.as3zlib.System");
