// Gerado de `com/greensock/easing/Sine.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";

export class Sine {
  declare static _HALF_PI: number;

  constructor() {
    $init(this);
  }

  static easeIn(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return -param3 * Math.cos(param1 / param4 * Sine._HALF_PI) + param3 + param2;
  }

  static easeOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return param3 * Math.sin(param1 / param4 * Sine._HALF_PI) + param2;
  }

  static easeInOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return -param3 * 0.5 * (Math.cos(Math.PI * param1 / param4) - 1) + param2;
  }

}
$class(Sine, "com.greensock.easing.Sine");
$statics(Sine, ["_HALF_PI"], () => {
  Sine._HALF_PI = Math.PI * 0.5;
});
