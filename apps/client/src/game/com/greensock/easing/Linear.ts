// Gerado de `com/greensock/easing/Linear.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class Linear {
  static readonly power: number = 0;

  constructor() {
    $init(this);
  }

  static easeNone(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return param3 * param1 / param4 + param2;
  }

  static easeIn(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return param3 * param1 / param4 + param2;
  }

  static easeOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return param3 * param1 / param4 + param2;
  }

  static easeInOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return param3 * param1 / param4 + param2;
  }

}
$class(Linear, "com.greensock.easing.Linear");
