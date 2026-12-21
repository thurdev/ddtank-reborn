// Gerado de `com/greensock/easing/Bounce.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class Bounce {
  constructor() {
    $init(this);
  }

  static easeOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    if ((param1 = param1 / param4) < 1 / 2.75) {
      return param3 * (7.5625 * param1 * param1) + param2;
    }
    if (param1 < 2 / 2.75) {
      return param3 * (7.5625 * (param1 = param1 - 1.5 / 2.75) * param1 + 0.75) + param2;
    }
    if (param1 < 2.5 / 2.75) {
      return param3 * (7.5625 * (param1 = param1 - 2.25 / 2.75) * param1 + 0.9375) + param2;
    }
    return param3 * (7.5625 * (param1 = param1 - 2.625 / 2.75) * param1 + 0.984375) + param2;
  }

  static easeIn(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return param3 - Bounce.easeOut(param4 - param1, 0, param3, param4) + param2;
  }

  static easeInOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    if (param1 < param4 * 0.5) {
      return Bounce.easeIn(param1 * 2, 0, param3, param4) * 0.5 + param2;
    }
    return Bounce.easeOut(param1 * 2 - param4, 0, param3, param4) * 0.5 + param3 * 0.5 + param2;
  }

}
$class(Bounce, "com.greensock.easing.Bounce");
