// Gerado de `road7th/math/XLine.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";
import { interpolatePointByX } from "./interpolatePointByX";

export class XLine {
  declare list: any[];
  declare fix: boolean;
  declare fixValue: number;

  constructor(...rest: any[]) {
    $init(this);
    this.line = rest;
  }

  static ToString(param1: any[]): string {
    var _loc3_: Point = null;
    var _loc2_: string = "";
    try {
      for (_loc3_ of $each(param1)) {
        _loc2_ += _loc3_.x + ":" + _loc3_.y + ",";
      }
    } catch (e: any) {
    }
    return _loc2_;
  }

  static parse(param1: string): any[] {
    var _loc3_: any[] = null;
    var _loc4_: any[] = null;
    var _loc5_: number = 0;
    var _loc2_: any[] = new Array();
    try {
      _loc3_ = (param1.match(/([-]?\d+[\.]?\d*)/g) ?? []);
      _loc4_ = new Array();
      _loc5_ = 0;
      while (_loc5_ < _loc3_.length) {
        _loc2_.push(new Point(Number(_loc3_[_loc5_]), Number(_loc3_[_loc5_ + 1])));
        _loc5_ += 2;
      }
    } catch (e: any) {
    }
    return _loc2_;
  }

  set line(param1: any[]) {
    this.list = param1;
    if (this.list == null || this.list.length == 0) {
      this.fix = true;
      this.fixValue = 1;
    }
    else if (this.list.length == 1) {
      this.fix = true;
      this.fixValue = Number(this.list[0].y);
    }
    else if (this.list.length == 2 && this.list[0].y == this.list[1].y) {
      this.fix = true;
      this.fixValue = Number(this.list[0].y);
    }
    else {
      this.fix = false;
    }
  }

  get line(): any[] {
    return this.list;
  }

  interpolate(param1: number): number {
    param1 = +param1;
    var _loc2_: Point = null;
    var _loc3_: Point = null;
    var _loc4_: number = 0;
    if (!this.fix) {
      _loc4_ = 1;
      while (_loc4_ < this.list.length) {
        _loc3_ = this.list[_loc4_];
        _loc2_ = this.list[_loc4_ - 1];
        if (_loc3_.x > param1) {
          break;
        }
        _loc4_++;
      }
      return interpolatePointByX(_loc2_, _loc3_, param1);
    }
    return this.fixValue;
  }

}
$class(XLine, "road7th.math.XLine", {
  fields(this: XLine) {
    this.list ??= null;
    this.fix = true;
    this.fixValue = 1;
  },
  describe: "a:line:Array:readwrite",
});
