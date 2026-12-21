// Gerado de `ddt/utils/GraphicsUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Shape } from "@ddt/flash/display/Shape";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class GraphicsUtils {
  constructor() {
    $init(this);
  }

  static drawSector(param1: number, param2: number, param3: number, param4: number, param5: number): Sprite {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5;
    var _loc14_: number = NaN;
    var _loc15_: number = NaN;
    var _loc6_: Sprite = new Sprite();
    var _loc7_: number = param3;
    var _loc8_: number = 0;
    if (param4 != 0) {
      _loc7_ = Math.cos(param4 * Math.PI / 180) * param3;
      _loc8_ = Math.sin(param4 * Math.PI / 180) * param3;
    }
    _loc6_.graphics.beginFill(16776960, 1);
    _loc6_.graphics.moveTo(param1, param2);
    _loc6_.graphics.lineTo(param1 + _loc7_, param2 - _loc8_);
    var _loc9_: number = param5 * Math.PI / 180 / param5;
    var _loc10_: number = Math.cos(_loc9_);
    var _loc11_: number = Math.sin(_loc9_);
    var _loc13_: number = 0;
    while (_loc13_ < param5) {
      _loc14_ = _loc10_ * _loc7_ - _loc11_ * _loc8_;
      _loc15_ = _loc10_ * _loc8_ + _loc11_ * _loc7_;
      _loc7_ = _loc14_;
      _loc8_ = _loc15_;
      _loc6_.graphics.lineTo(_loc7_ + param1, -_loc8_ + param2);
      _loc13_++;
    }
    _loc6_.graphics.lineTo(param1, param2);
    _loc6_.graphics.endFill();
    return _loc6_;
  }

  static drawDisplayMask(param1: DisplayObject): DisplayObject {
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = NaN;
    var _loc2_: BitmapData = new BitmapData(param1.width, param1.height, true, 16711680);
    _loc2_.draw(param1);
    var _loc3_: Shape = new Shape();
    _loc3_.cacheAsBitmap = true;
    var _loc4_: number = 0;
    while (_loc4_ < _loc2_.width) {
      _loc5_ = 0;
      while (_loc5_ < _loc2_.height) {
        _loc6_ = _loc2_.getPixel32(_loc4_, _loc5_);
        _loc7_ = uint(_loc6_ >> 24 & 255);
        _loc8_ = _loc7_ / 255;
        if (_loc6_ > 0) {
          _loc3_.graphics.beginFill(0, _loc8_);
          _loc3_.graphics.drawCircle(_loc4_, _loc5_, 1);
        }
        _loc5_++;
      }
      _loc4_++;
    }
    return _loc3_;
  }

  static changeSectorAngle(param1: Sprite, param2: number, param3: number, param4: number, param5: number, param6: number): void {
    param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5; param6 = +param6;
    var _loc14_: number = NaN;
    var _loc15_: number = NaN;
    param1.graphics.clear();
    var _loc7_: number = param4;
    var _loc8_: number = 0;
    if (param5 != 0) {
      _loc7_ = Math.cos(param5 * Math.PI / 180) * param4;
      _loc8_ = Math.sin(param5 * Math.PI / 180) * param4;
    }
    param1.graphics.beginFill(16776960, 1);
    param1.graphics.moveTo(param2, param3);
    param1.graphics.lineTo(param2 + _loc7_, param3 - _loc8_);
    var _loc9_: number = param6 * Math.PI / 180 / param6;
    var _loc10_: number = Math.cos(_loc9_);
    var _loc11_: number = Math.sin(_loc9_);
    var _loc13_: number = 0;
    while (_loc13_ < param6) {
      _loc14_ = _loc10_ * _loc7_ - _loc11_ * _loc8_;
      _loc15_ = _loc10_ * _loc8_ + _loc11_ * _loc7_;
      _loc7_ = _loc14_;
      _loc8_ = _loc15_;
      param1.graphics.lineTo(_loc7_ + param2, -_loc8_ + param3);
      _loc13_++;
    }
    param1.graphics.lineTo(param2, param3);
    param1.graphics.endFill();
  }

}
$class(GraphicsUtils, "ddt.utils.GraphicsUtils");
