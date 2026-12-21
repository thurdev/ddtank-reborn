// Gerado de `ddt/utils/Geometry.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";

export class Geometry {
  constructor() {
    $init(this);
  }

  static getAngle4(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return Math.atan2(param4 - param2, param3 - param1);
  }

  static getAngle(param1: Point, param2: Point): number {
    return Math.atan2(param2.y - param1.y, param2.x - param1.x);
  }

  static nextPoint2(param1: number, param2: number, param3: number, param4: number): Point {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return new Point(param1 + Math.cos(param3) * param4, param2 + Math.sin(param3) * param4);
  }

  static nextPoint(param1: Point, param2: number, param3: number): Point {
    param2 = +param2; param3 = +param3;
    return new Point(param1.x + Math.cos(param2) * param3, param1.y + Math.sin(param2) * param3);
  }

  static standardAngle(param1: number): number {
    param1 = +param1;
    param1 %= 2 * Math.PI;
    if (param1 > Math.PI) {
      param1 -= 2 * Math.PI;
    }
    else if (param1 < -Math.PI) {
      param1 += 2 * Math.PI;
    }
    return param1;
  }

  static crossAngle(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return Geometry.standardAngle(Geometry.standardAngle(param1) - Geometry.standardAngle(param2));
  }

  static isClockwish(param1: number, param2: number): boolean {
    param1 = +param1; param2 = +param2;
    return Geometry.crossAngle(param1, param2) < 0;
  }

  static cross_x(param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6; param7 = +param7; param8 = +param8;
    var _loc9_: number = (param2 - param4) / (param3 * param2 - param1 * param4);
    var _loc10_: number = (param3 - param1) / (param3 * param2 - param1 * param4);
    var _loc11_: number = (param6 - param8) / (param7 * param6 - param5 * param8);
    var _loc12_: number = (param7 - param5) / (param7 * param6 - param5 * param8);
    return Number((_loc10_ - _loc12_) / (_loc11_ * _loc10_ - _loc9_ * _loc12_));
  }

  static cross_y(param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6; param7 = +param7; param8 = +param8;
    var _loc9_: number = (param2 - param4) / (param3 * param2 - param1 * param4);
    var _loc10_: number = (param3 - param1) / (param3 * param2 - param1 * param4);
    var _loc11_: number = (param6 - param8) / (param7 * param6 - param5 * param8);
    var _loc12_: number = (param7 - param5) / (param7 * param6 - param5 * param8);
    return Number((_loc9_ - _loc11_) / (_loc12_ * _loc9_ - _loc10_ * _loc11_));
  }

  static crossPoint2D(param1: number, param2: number, param3: number, param4: number, param5: number, param6: number, param7: number, param8: number): Point {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6; param7 = +param7; param8 = +param8;
    var _loc9_: number = (param2 - param4) / (param3 * param2 - param1 * param4);
    var _loc10_: number = (param3 - param1) / (param3 * param2 - param1 * param4);
    var _loc11_: number = (param6 - param8) / (param7 * param6 - param5 * param8);
    var _loc12_: number = (param7 - param5) / (param7 * param6 - param5 * param8);
    var _loc13_: number = (_loc10_ - _loc12_) / (_loc11_ * _loc10_ - _loc9_ * _loc12_);
    var _loc14_: number = (_loc9_ - _loc11_) / (_loc12_ * _loc9_ - _loc10_ * _loc11_);
    return new Point(_loc13_, _loc14_);
  }

  static distance(param1: Point, param2: Point): number {
    return Math.sqrt(Geometry.distanceSq(param1, param2));
  }

  static distanceSq(param1: Point, param2: Point): number {
    return (param1.x - param2.x) * (param1.x - param2.x) + (param1.y - param2.y) * (param1.y - param2.y);
  }

}
$class(Geometry, "ddt.utils.Geometry");
