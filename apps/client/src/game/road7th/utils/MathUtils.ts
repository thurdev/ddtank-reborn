// Gerado de `road7th/utils/MathUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { Point } from "@ddt/flash/geom/Point";

export class MathUtils {
  constructor() {
    $init(this);
  }

  static AngleToRadian(param1: number): number {
    param1 = +param1;
    return param1 / 180 * Math.PI;
  }

  static RadianToAngle(param1: number): number {
    param1 = +param1;
    return param1 / Math.PI * 180;
  }

  static atan2(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return MathUtils.RadianToAngle(Math.atan2(param1, param2));
  }

  static GetAngleTwoPoint(param1: Point, param2: Point): number {
    var _loc3_: number = param1.x - param2.x;
    var _loc4_: number = param1.y - param2.y;
    return Math.floor(MathUtils.RadianToAngle(Math.atan2(_loc4_, _loc3_)));
  }

  static cos(param1: number): number {
    param1 = +param1;
    return Math.cos(MathUtils.AngleToRadian(param1));
  }

  static sin(param1: number): number {
    param1 = +param1;
    return Math.sin(MathUtils.AngleToRadian(param1));
  }

  static getValueInRange(param1: number, param2: number, param3: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3;
    if (param1 <= param2) {
      return param2;
    }
    if (param1 >= param3) {
      return param3;
    }
    return param1;
  }

  static isInRange(param1: number, param2: number, param3: number, param4: boolean = false, param5: boolean = true): boolean {
    param1 = +param1; param2 = +param2; param3 = +param3;
    if (param1 < param2 || param1 > param3) {
      return false;
    }
    if (param1 == param2) {
      return param4;
    }
    if (param1 == param3) {
      return param5;
    }
    return true;
  }

}
$class(MathUtils, "road7th.utils.MathUtils");
