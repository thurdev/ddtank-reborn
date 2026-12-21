// Gerado de `com/greensock/easing/Elastic.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";

export class Elastic {
  declare static _2PI: number;

  constructor() {
    $init(this);
  }

  static easeIn(param1: number, param2: number, param3: number, param4: number, param5: number = 0, param6: number = 0): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6;
    var _loc7_: number = NaN;
    if (param1 == 0) {
      return param2;
    }
    if ((param1 = param1 / param4) == 1) {
      return param2 + param3;
    }
    if (!param6) {
      param6 = param4 * 0.3;
    }
    if (!param5 || param3 > 0 && param5 < param3 || param3 < 0 && param5 < -param3) {
      param5 = param3;
      _loc7_ = param6 / 4;
    }
    else {
      _loc7_ = param6 / Elastic._2PI * Math.asin(param3 / param5);
    }
    return -(param5 * Math.pow(2, 10 * (param1 = Number(param1 - 1))) * Math.sin((param1 * param4 - _loc7_) * Elastic._2PI / param6)) + param2;
  }

  static easeOut(param1: number, param2: number, param3: number, param4: number, param5: number = 0, param6: number = 0): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6;
    var _loc7_: number = NaN;
    if (param1 == 0) {
      return param2;
    }
    if ((param1 = param1 / param4) == 1) {
      return param2 + param3;
    }
    if (!param6) {
      param6 = param4 * 0.3;
    }
    if (!param5 || param3 > 0 && param5 < param3 || param3 < 0 && param5 < -param3) {
      param5 = param3;
      _loc7_ = param6 / 4;
    }
    else {
      _loc7_ = param6 / Elastic._2PI * Math.asin(param3 / param5);
    }
    return param5 * Math.pow(2, -10 * param1) * Math.sin((param1 * param4 - _loc7_) * Elastic._2PI / param6) + param3 + param2;
  }

  static easeInOut(param1: number, param2: number, param3: number, param4: number, param5: number = 0, param6: number = 0): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6;
    var _loc7_: number = NaN;
    if (param1 == 0) {
      return param2;
    }
    if ((param1 = param1 / (param4 * 0.5)) == 2) {
      return param2 + param3;
    }
    if (!param6) {
      param6 = param4 * (0.3 * 1.5);
    }
    if (!param5 || param3 > 0 && param5 < param3 || param3 < 0 && param5 < -param3) {
      param5 = param3;
      _loc7_ = param6 / 4;
    }
    else {
      _loc7_ = param6 / Elastic._2PI * Math.asin(param3 / param5);
    }
    if (param1 < 1) {
      return -0.5 * (param5 * Math.pow(2, 10 * (param1 = Number(param1 - 1))) * Math.sin((param1 * param4 - _loc7_) * Elastic._2PI / param6)) + param2;
    }
    return param5 * Math.pow(2, -10 * (param1 = Number(param1 - 1))) * Math.sin((param1 * param4 - _loc7_) * Elastic._2PI / param6) * 0.5 + param3 + param2;
  }

}
$class(Elastic, "com.greensock.easing.Elastic");
$statics(Elastic, ["_2PI"], () => {
  Elastic._2PI = Math.PI * 2;
});
