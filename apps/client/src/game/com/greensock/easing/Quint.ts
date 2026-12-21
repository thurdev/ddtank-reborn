// Gerado de `com/greensock/easing/Quint.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class Quint {
  static readonly power: number = 4;

  constructor() {
    $init(this);
  }

  static easeIn(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    var _loc5_: number = param3 * (param1 = param1 / param4) * param1 * param1 * param1 * param1 + param2;
    if (_loc5_ > Number.MAX_VALUE || _loc5_ < Number.MAX_VALUE) {
      return 1;
    }
    return _loc5_;
  }

  static easeOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return param3 * ((param1 = param1 / param4 - 1) * param1 * param1 * param1 * param1 + 1) + param2;
  }

  static easeInOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    if ((param1 = param1 / (param4 * 0.5)) < 1) {
      return param3 * 0.5 * param1 * param1 * param1 * param1 * param1 + param2;
    }
    return param3 * 0.5 * ((param1 = param1 - 2) * param1 * param1 * param1 * param1 + 2) + param2;
  }

}
$class(Quint, "com.greensock.easing.Quint");
