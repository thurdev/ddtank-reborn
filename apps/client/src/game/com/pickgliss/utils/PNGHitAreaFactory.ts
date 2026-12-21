// Gerado de `com/pickgliss/utils/PNGHitAreaFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, uint } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";
import { Sprite } from "@ddt/flash/display/Sprite";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class PNGHitAreaFactory {
  static points1: Point[] = null;
  static points2: Point[] = null;
  static coord: number[] = null;
  static commands: number[] = null;

  constructor() {
    $init(this);
  }

  static drawHitArea(param1: BitmapData): Sprite {
    var _loc2_: Point = null;
    var _loc3_: Point = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    PNGHitAreaFactory.getPointAroundImage(param1);
    for (_loc2_ of $each(PNGHitAreaFactory.points1)) {
      PNGHitAreaFactory.coord.push(_loc2_.x);
      PNGHitAreaFactory.coord.push(_loc2_.y);
    }
    for (_loc3_ of $each(PNGHitAreaFactory.points2)) {
      PNGHitAreaFactory.coord.push(_loc3_.x);
      PNGHitAreaFactory.coord.push(_loc3_.y);
    }
    _loc4_ = uint(PNGHitAreaFactory.points1.length + PNGHitAreaFactory.points2.length);
    PNGHitAreaFactory.commands.push(1);
    _loc5_ = 1;
    while (_loc5_ < _loc4_) {
      PNGHitAreaFactory.commands.push(2);
      _loc5_++;
    }
    var _loc6_: Sprite = new Sprite();
    _loc6_.graphics.beginFill(16711680);
    _loc6_.graphics.drawPath(PNGHitAreaFactory.commands, PNGHitAreaFactory.coord);
    _loc6_.graphics.endFill();
    return _loc6_;
  }

  static getPointAroundImage(param1: BitmapData): void {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    PNGHitAreaFactory.points1 = [];
    PNGHitAreaFactory.points2 = [];
    PNGHitAreaFactory.commands = [];
    PNGHitAreaFactory.coord = [];
    var _loc2_: number = param1.width;
    var _loc3_: number = param1.height;
    _loc4_ = 1;
    while (_loc4_ <= _loc2_) {
      _loc5_ = 1;
      while (_loc5_ <= _loc3_) {
        _loc7_ = uint(param1.getPixel32(_loc4_, _loc5_) >> 24 & 255);
        if (_loc7_ != 0) {
          PNGHitAreaFactory.points1.push(new Point(_loc4_, _loc5_));
          break;
        }
        _loc5_++;
      }
      _loc6_ = _loc3_;
      while (_loc6_ > 0) {
        _loc8_ = uint(param1.getPixel32(_loc4_, _loc6_) >> 24 & 255);
        if (_loc8_ != 0 && _loc4_ != _loc6_) {
          PNGHitAreaFactory.points2.unshift(new Point(_loc4_, _loc6_));
          break;
        }
        _loc6_--;
      }
      _loc4_++;
    }
  }

}
$class(PNGHitAreaFactory, "com.pickgliss.utils.PNGHitAreaFactory");
