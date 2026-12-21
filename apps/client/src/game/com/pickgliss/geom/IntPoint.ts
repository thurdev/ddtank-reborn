// Gerado de `com/pickgliss/geom/IntPoint.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";

export class IntPoint {
  declare x: number;
  declare y: number;

  constructor(param1: number = 0, param2: number = 0) {
    param1 |= 0; param2 |= 0;
    $init(this);
    this.x = param1;
    this.y = param2;
  }

  static creatWithPoint(param1: Point): IntPoint {
    return new IntPoint(param1.x, param1.y);
  }

  toPoint(): Point {
    return new Point(this.x, this.y);
  }

  setWithPoint(param1: Point): void {
    this.x = int(param1.x);
    this.y = int(param1.y);
  }

  setLocation(param1: IntPoint): void {
    this.x = param1.x;
    this.y = param1.y;
  }

  setLocationXY(param1: number = 0, param2: number = 0): void {
    param1 |= 0; param2 |= 0;
    this.x = param1;
    this.y = param2;
  }

  move(param1: number, param2: number): IntPoint {
    param1 |= 0; param2 |= 0;
    this.x += param1;
    this.y += param2;
    return this;
  }

  moveRadians(param1: number, param2: number): IntPoint {
    param1 |= 0; param2 |= 0;
    this.x = int(this.x + Math.round(Math.cos(param1) * param2));
    this.y = int(this.y + Math.round(Math.sin(param1) * param2));
    return this;
  }

  nextPoint(param1: number, param2: number): IntPoint {
    param1 = +param1; param2 = +param2;
    return new IntPoint(this.x + Math.cos(param1) * param2, this.y + Math.sin(param1) * param2);
  }

  distanceSq(param1: IntPoint): number {
    var _loc2_: number = param1.x;
    var _loc3_: number = param1.y;
    return (this.x - _loc2_) * (this.x - _loc2_) + (this.y - _loc3_) * (this.y - _loc3_);
  }

  distance(param1: IntPoint): number {
    return int(Math.sqrt(this.distanceSq(param1)));
  }

  equals(param1: any): boolean {
    var _loc2_: IntPoint = $as(param1, IntPoint);
    if (_loc2_ == null) {
      return false;
    }
    return this.x === _loc2_.x && this.y === _loc2_.y;
  }

  clone(): IntPoint {
    return new IntPoint(this.x, this.y);
  }

  toString(): string {
    return "IntPoint[" + this.x + "," + this.y + "]";
  }

}
$class(IntPoint, "com.pickgliss.geom.IntPoint", {
  fields(this: IntPoint) {
    this.x = 0;
    this.y = 0;
  },
  describe: "v:x:int;v:y:int",
});
