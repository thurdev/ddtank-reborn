// Gerado de `com/pickgliss/geom/IntRectangle.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { IntPoint } from "./IntPoint";
import { IntDimension } from "./IntDimension";

export class IntRectangle {
  declare x: number;
  declare y: number;
  declare width: number;
  declare height: number;

  constructor(param1: number = 0, param2: number = 0, param3: number = 0, param4: number = 0) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    $init(this);
    this.setRectXYWH(param1, param2, param3, param4);
  }

  static creatWithRectangle(param1: Rectangle): IntRectangle {
    return new IntRectangle(param1.x, param1.y, param1.width, param1.height);
  }

  toRectangle(): Rectangle {
    return new Rectangle(this.x, this.y, this.width, this.height);
  }

  setWithRectangle(param1: Rectangle): void {
    this.x = int(param1.x);
    this.y = int(param1.y);
    this.width = int(param1.width);
    this.height = int(param1.height);
  }

  setRect(param1: IntRectangle): void {
    this.setRectXYWH(param1.x, param1.y, param1.width, param1.height);
  }

  setRectXYWH(param1: number, param2: number, param3: number, param4: number): void {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    this.x = param1;
    this.y = param2;
    this.width = param3;
    this.height = param4;
  }

  setLocation(param1: IntPoint): void {
    this.x = param1.x;
    this.y = param1.y;
  }

  setSize(param1: IntDimension): void {
    this.width = param1.width;
    this.height = param1.height;
  }

  getSize(): IntDimension {
    return new IntDimension(this.width, this.height);
  }

  getLocation(): IntPoint {
    return new IntPoint(this.x, this.y);
  }

  union(param1: IntRectangle): IntRectangle {
    var _loc2_: number = int(Math.min(this.x, param1.x));
    var _loc3_: number = int(Math.max(this.x + this.width, param1.x + param1.width));
    var _loc4_: number = int(Math.min(this.y, param1.y));
    var _loc5_: number = int(Math.max(this.y + this.height, param1.y + param1.height));
    return new IntRectangle(_loc2_, _loc4_, _loc3_ - _loc2_, _loc5_ - _loc4_);
  }

  grow(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this.x -= param1;
    this.y -= param2;
    this.width += param1 * 2;
    this.height += param2 * 2;
  }

  move(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this.x += param1;
    this.y += param2;
  }

  resize(param1: number = 0, param2: number = 0): void {
    param1 |= 0; param2 |= 0;
    this.width += param1;
    this.height += param2;
  }

  leftTop(): IntPoint {
    return new IntPoint(this.x, this.y);
  }

  rightTop(): IntPoint {
    return new IntPoint(this.x + this.width, this.y);
  }

  leftBottom(): IntPoint {
    return new IntPoint(this.x, this.y + this.height);
  }

  rightBottom(): IntPoint {
    return new IntPoint(this.x + this.width, this.y + this.height);
  }

  containsPoint(param1: IntPoint): boolean {
    if (param1.x < this.x || param1.y < this.y || param1.x > this.x + this.width || param1.y > this.y + this.height) {
      return false;
    }
    return true;
  }

  equals(param1: any): boolean {
    var _loc2_: IntRectangle = $as(param1, IntRectangle);
    if (_loc2_ == null) {
      return false;
    }
    return this.x === _loc2_.x && this.y === _loc2_.y && this.width === _loc2_.width && this.height === _loc2_.height;
  }

  clone(): IntRectangle {
    return new IntRectangle(this.x, this.y, this.width, this.height);
  }

  toString(): string {
    return "IntRectangle[x:" + this.x + ",y:" + this.y + ", width:" + this.width + ",height:" + this.height + "]";
  }

}
$class(IntRectangle, "com.pickgliss.geom.IntRectangle", {
  fields(this: IntRectangle) {
    this.x = 0;
    this.y = 0;
    this.width = 0;
    this.height = 0;
  },
  describe: "v:x:int;v:y:int;v:width:int;v:height:int",
});
