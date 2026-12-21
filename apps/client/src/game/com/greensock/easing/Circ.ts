// Gerado de `com/greensock/easing/Circ.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class Circ {
  constructor() {
    $init(this);
  }

  static easeIn(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return -param3 * (Math.sqrt(1 - (param1 = Number(param1 / param4)) * param1) - 1) + param2;
  }

  static easeOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return param3 * Math.sqrt(1 - (param1 = Number(param1 / param4 - 1)) * param1) + param2;
  }

  static easeInOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    if ((param1 = param1 / (param4 * 0.5)) < 1) {
      return -param3 * 0.5 * (Math.sqrt(1 - param1 * param1) - 1) + param2;
    }
    return param3 * 0.5 * (Math.sqrt(1 - (param1 = Number(param1 - 2)) * param1) + 1) + param2;
  }

}
$class(Circ, "com.greensock.easing.Circ");
