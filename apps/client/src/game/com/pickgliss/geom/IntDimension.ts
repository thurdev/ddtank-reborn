// Gerado de `com/pickgliss/geom/IntDimension.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, int } from "@ddt/flash/as3";
import { IntRectangle } from "./IntRectangle";
import { IntPoint } from "./IntPoint";

export class IntDimension {
  declare width: number;
  declare height: number;

  constructor(param1: number = 0, param2: number = 0) {
    param1 |= 0; param2 |= 0;
    $init(this);
    this.width = param1;
    this.height = param2;
  }

  static createBigDimension(): IntDimension {
    return new IntDimension(100000, 100000);
  }

  setSize(param1: IntDimension): void {
    this.width = param1.width;
    this.height = param1.height;
  }

  setSizeWH(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    this.width = param1;
    this.height = param2;
  }

  increaseSize(param1: IntDimension): IntDimension {
    this.width += param1.width;
    this.height += param1.height;
    return this;
  }

  decreaseSize(param1: IntDimension): IntDimension {
    this.width -= param1.width;
    this.height -= param1.height;
    return this;
  }

  change(param1: number, param2: number): IntDimension {
    param1 |= 0; param2 |= 0;
    this.width += param1;
    this.height += param2;
    return this;
  }

  changedSize(param1: number, param2: number): IntDimension {
    param1 |= 0; param2 |= 0;
    return new IntDimension(param1, param2);
  }

  combine(param1: IntDimension): IntDimension {
    this.width = int(Math.max(this.width, param1.width));
    this.height = int(Math.max(this.height, param1.height));
    return this;
  }

  combineSize(param1: IntDimension): IntDimension {
    return this.clone().combine(param1);
  }

  getBounds(param1: number = 0, param2: number = 0): IntRectangle {
    param1 |= 0; param2 |= 0;
    var _loc3_: IntPoint = new IntPoint(param1, param2);
    var _loc4_: IntRectangle = new IntRectangle();
    _loc4_.setLocation(_loc3_);
    _loc4_.setSize(this);
    return _loc4_;
  }

  equals(param1: any): boolean {
    var _loc2_: IntDimension = $as(param1, IntDimension);
    if (_loc2_ == null) {
      return false;
    }
    return this.width === _loc2_.width && this.height === _loc2_.height;
  }

  clone(): IntDimension {
    return new IntDimension(this.width, this.height);
  }

  toString(): string {
    return "IntDimension[" + this.width + "," + this.height + "]";
  }

}
$class(IntDimension, "com.pickgliss.geom.IntDimension", {
  fields(this: IntDimension) {
    this.width = 0;
    this.height = 0;
  },
  describe: "v:width:int;v:height:int",
});
