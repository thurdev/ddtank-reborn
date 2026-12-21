// Gerado de `ddt/utils/BitmapUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, uint } from "@ddt/flash/as3";
import { Timer } from "@ddt/flash/utils/Timer";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { ColorTransform } from "@ddt/flash/geom/ColorTransform";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import { Event } from "@ddt/flash/events/Event";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { Shape } from "@ddt/flash/display/Shape";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BitmapUtils {
  static _maskShape: Shape = null;
  static _curX: number = NaN;
  static _curY: number = NaN;
  static _rowNumber: number = NaN;
  static _rowWitdh: number = NaN;
  static _rowHeight: number = NaN;
  static _frameStep: number = NaN;
  static _curRow: number = 0;
  static _sleepSecond: number = 0;
  static _callBack: Function = null;
  static _timer: Timer = null;
  static _isMask: string = null;

  constructor() {
    $init(this);
  }

  static updateColor(param1: BitmapData, param2: number): BitmapData {
    param2 = +param2;
    if (!param1 || isNaN(param2)) {
      return param1;
    }
    var _loc3_: BitmapData = new BitmapData(param1.width, param1.height, true, 0);
    var _loc4_: BitmapData = param1.clone();
    var _loc5_: ColorTransform = BitmapUtils.getHightlightColorTransfrom(param2);
    if (_loc5_) {
      _loc4_.draw(param1, null, _loc5_, null, null, true);
    }
    _loc3_.draw(param1, null, BitmapUtils.getColorTransfromByColor(param2));
    _loc3_.draw(_loc4_, null, null, BlendMode.HARDLIGHT);
    _loc4_.dispose();
    _loc4_ = null;
    return _loc3_;
  }

  static getHightlightColorTransfrom(param1: number): ColorTransform {
    param1 >>>= 0;
    var _loc2_: number = uint(param1 >> 16 & 255);
    var _loc3_: number = uint(param1 >> 8 & 255);
    var _loc4_: number = uint(param1 & 255);
    var _loc5_: number = uint(param1 >> 24 & 255);
    var _loc6_: number = _loc2_;
    var _loc7_: number = _loc3_;
    var _loc8_: number = _loc4_;
    var _loc9_: boolean = false;
    if (!(_loc6_ == _loc7_ || _loc6_ == _loc8_ || _loc7_ == _loc8_)) {
      if (_loc6_ > _loc7_) {
        if (_loc6_ > _loc8_) {
          _loc6_ = 50;
          _loc7_ = 0;
          _loc8_ = 0;
          _loc9_ = true;
        }
        else {
          _loc6_ = 0;
          _loc7_ = 0;
          _loc8_ = 50;
          _loc9_ = true;
        }
      }
      else if (_loc7_ > _loc8_) {
        _loc6_ = 10;
        _loc7_ = 30;
        _loc8_ = 30;
        _loc9_ = true;
      }
      else {
        _loc6_ = 0;
        _loc7_ = 0;
        _loc8_ = 50;
        _loc9_ = true;
      }
    }
    if (_loc9_) {
      return new ColorTransform(1, 1, 1, 1, _loc6_, _loc7_, _loc8_, 0);
    }
    return null;
  }

  static setBitmapDataGray(param1: BitmapData): void {
    var _loc5_: number = 0;
    var _loc2_: number[] = param1.getVector(param1.rect);
    var _loc3_: number = uint(_loc2_.length);
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      _loc5_ = _loc2_[_loc4_] << 16 >>> 24;
      _loc2_[_loc4_] = uint(_loc5_ << 16 | _loc5_ << 8 | _loc5_);
      _loc4_++;
    }
    param1.setVector(param1.rect, _loc2_);
  }

  static getColorTransfromByColor(param1: number): ColorTransform {
    param1 >>>= 0;
    var _loc2_: number = uint(param1 >> 16 & 255);
    var _loc3_: number = uint(param1 >> 8 & 255);
    var _loc4_: number = uint(param1 & 255);
    var _loc5_: number = uint(param1 >> 24 & 255);
    if (!(_loc2_ == _loc3_ || _loc2_ == _loc4_ || _loc3_ == _loc4_)) {
      if (_loc2_ < _loc3_ && _loc2_ < _loc4_) {
        if (_loc3_ < _loc4_) {
          _loc3_ += 40;
          _loc4_ += 10;
        }
        else {
          _loc3_ += 40;
          _loc4_ += 10;
        }
      }
      else if (_loc3_ < _loc2_ && _loc3_ < _loc4_) {
        if (_loc2_ < _loc4_) {
          _loc2_ += 40;
          _loc4_ += 10;
        }
        else {
          _loc2_ += 40;
          _loc4_ += 10;
        }
      }
      else if (_loc4_ < _loc3_ && _loc4_ < _loc2_) {
        if (_loc3_ < _loc2_) {
          _loc3_ += 40;
          _loc2_ += 10;
        }
        else {
          _loc3_ += 40;
          _loc2_ += 10;
        }
      }
    }
    return new ColorTransform(0, 0, 0, 1, _loc2_, _loc3_, _loc4_, 0);
  }

  static maskMovie(param1: DisplayObject, param2: Shape, param3: string, param4: number, param5: number, param6: number, param7: number, param8: number, param9: Function): void {
    param4 = +param4; param5 = +param5; param6 = +param6; param7 = +param7; param8 |= 0;
    if (!param1 && !param1.parent) {
      return;
    }
    BitmapUtils._callBack = param9;
    BitmapUtils._maskShape = param2;
    BitmapUtils._isMask = param3;
    BitmapUtils._curX = 0;
    BitmapUtils._curY = 0;
    BitmapUtils._rowNumber = param4;
    BitmapUtils._rowWitdh = param5;
    BitmapUtils._rowHeight = param6;
    BitmapUtils._sleepSecond = param8;
    BitmapUtils._frameStep = param7;
    BitmapUtils._curRow = 0;
    if (BitmapUtils._isMask == "true") {
      param1.parent.addChild(BitmapUtils._maskShape);
      param1.mask = BitmapUtils._maskShape;
      BitmapUtils._maskShape.addEventListener(Event.ENTER_FRAME, $m(BitmapUtils, "onMaskMovieEnerFrame"));
    }
    else {
      param1.mask = null;
      BitmapUtils._timer = new Timer(BitmapUtils._sleepSecond * 1000);
      BitmapUtils._timer.addEventListener(TimerEvent.TIMER, $m(BitmapUtils, "onMaskMovieTimer"));
      BitmapUtils._timer.start();
    }
  }

  static onMaskMovieEnerFrame(param1: Event): void {
    BitmapUtils._maskShape.graphics.beginFill(0);
    BitmapUtils._maskShape.graphics.drawRect(BitmapUtils._curX, BitmapUtils._curY, BitmapUtils._frameStep, BitmapUtils._rowHeight);
    BitmapUtils._maskShape.graphics.endFill();
    BitmapUtils._curX += BitmapUtils._frameStep;
    if (BitmapUtils._curX >= BitmapUtils._rowWitdh) {
      ++BitmapUtils._curRow;
      BitmapUtils._curX = 0;
      BitmapUtils._curY = BitmapUtils._curRow * BitmapUtils._rowHeight;
    }
    if (BitmapUtils._curRow >= BitmapUtils._rowNumber) {
      BitmapUtils._maskShape.removeEventListener(Event.ENTER_FRAME, $m(BitmapUtils, "onMaskMovieEnerFrame"));
      if (BitmapUtils._callBack == null) {
        return;
      }
      if (BitmapUtils._sleepSecond > 0) {
        BitmapUtils._timer = new Timer(BitmapUtils._sleepSecond * 1000);
        BitmapUtils._timer.addEventListener(TimerEvent.TIMER, $m(BitmapUtils, "onMaskMovieTimer"));
        BitmapUtils._timer.start();
      }
      else {
        if (BitmapUtils._maskShape.parent) {
          BitmapUtils._maskShape.parent.removeChild(BitmapUtils._maskShape);
        }
        BitmapUtils._maskShape = null;
        BitmapUtils._callBack();
      }
    }
  }

  static onMaskMovieTimer(param1: TimerEvent): void {
    BitmapUtils._timer.stop();
    BitmapUtils._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(BitmapUtils, "onMaskMovieTimer"));
    BitmapUtils._timer = null;
    if (BitmapUtils._maskShape && BitmapUtils._maskShape.parent) {
      BitmapUtils._maskShape.parent.removeChild(BitmapUtils._maskShape);
    }
    BitmapUtils._maskShape = null;
    if (BitmapUtils._callBack != null) {
      BitmapUtils._callBack();
    }
  }

  static reverseBtimapData(param1: BitmapData): void {
    var _loc2_: number = param1.width;
    var _loc3_: number = param1.height;
    var _loc4_: number[] = param1.getVector(new Rectangle(0, 0, _loc2_, _loc3_));
    var _loc5_: number = 0;
    while (_loc5_ < _loc3_) {
      param1.setVector(new Rectangle(0, _loc5_, _loc2_, 1), _loc4_.splice(0, _loc2_).reverse());
      _loc5_++;
    }
  }

}
$class(BitmapUtils, "ddt.utils.BitmapUtils");
