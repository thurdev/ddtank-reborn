// Gerado de `com/pickgliss/utils/DisplayUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $is, $statics, int, uint } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";
import { Shape } from "@ddt/flash/display/Shape";
import { TextField } from "@ddt/flash/text/TextField";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import { StageReferance } from "../toplevel/StageReferance";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Component } from "../ui/core/Component";
import { Image } from "../ui/image/Image";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { FilterFrameText } from "../ui/text/FilterFrameText";
import { GradientText } from "../ui/text/GradientText";
import { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import { TextFieldAutoSize } from "@ddt/flash/text/TextFieldAutoSize";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { InnerRectangle } from "../geom/InnerRectangle";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class DisplayUtils {
  declare static ZERO_POINT: Point;

  constructor() {
    $init(this);
  }

  static removeDisplay(...rest: any[]): DisplayObject {
    var _loc2_: DisplayObject = null;
    for (_loc2_ of $each(rest)) {
      if (_loc2_ && _loc2_.parent) {
        _loc2_.parent.removeChild(_loc2_);
      }
    }
    return rest[0];
  }

  static drawRectShape(param1: number, param2: number, param3: Shape = null): Shape {
    param1 = +param1; param2 = +param2;
    var _loc4_: Shape = null;
    if (param3 == null) {
      _loc4_ = new Shape();
    }
    else {
      _loc4_ = param3;
    }
    _loc4_.graphics.clear();
    _loc4_.graphics.beginFill(16711680, 1);
    _loc4_.graphics.drawRect(0, 0, param1, param2);
    _loc4_.graphics.endFill();
    return _loc4_;
  }

  static drawTextShape(param1: TextField): DisplayObject {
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

  static isInTheStage(param1: Point, param2: DisplayObjectContainer = null): boolean {
    var _loc3_: Point = param1;
    if (param2) {
      _loc3_ = param2.localToGlobal(param1);
    }
    if (_loc3_.x < 0 || _loc3_.y < 0 || _loc3_.x > StageReferance.stageWidth || _loc3_.y > StageReferance.stageHeight) {
      return false;
    }
    return true;
  }

  static layoutDisplayWithInnerRect(param1: DisplayObject, param2: InnerRectangle, param3: number, param4: number): void {
    param3 |= 0; param4 |= 0;
    var _loc5_: Rectangle = null;
    if (param2 == null) {
      return;
    }
    if ($is(param1, Component)) {
      (param1 as Component).beginChanges();
    }
    _loc5_ = param2.getInnerRect(param3, param4);
    param1.x = _loc5_.x;
    param1.y = _loc5_.y;
    param1.width = _loc5_.width;
    param1.height = _loc5_.height;
    if ($is(param1, Component)) {
      (param1 as Component).commitChanges();
    }
  }

  static setFrame(param1: DisplayObject, param2: number): void {
    param2 |= 0;
    if ($is(param1, Image)) {
      (param1 as Image).setFrame(param2);
    }
    else if ($is(param1, MovieClip)) {
      (param1 as MovieClip).gotoAndStop(param2);
    }
    else if ($is(param1, FilterFrameText)) {
      (param1 as FilterFrameText).setFrame(param2);
    }
    else if ($is(param1, GradientText)) {
      (param1 as GradientText).setFrame(param2);
    }
  }

  static setDisplayObjectNotEnable(param1: DisplayObject): void {
    if ($is(param1, InteractiveObject)) {
      (param1 as InteractiveObject).mouseEnabled = false;
    }
    if ($is(param1, DisplayObjectContainer)) {
      (param1 as DisplayObjectContainer).mouseChildren = false;
      (param1 as DisplayObjectContainer).mouseEnabled = false;
    }
  }

  static getTextFieldLineHeight(param1: TextField): number {
    return int(param1.getLineMetrics(0).height);
  }

  static getTextFieldCareLinePosY(param1: TextField): number {
    var _loc2_: number = param1.caretIndex - 1;
    var _loc3_: number = int(param1.text.charCodeAt(_loc2_));
    var _loc4_: number = param1.getLineIndexOfChar(_loc2_);
    var _loc5_: number = 0;
    if (_loc3_ == 13) {
      _loc5_ = _loc4_ + 1;
    }
    else {
      _loc5_ = _loc4_;
    }
    return DisplayUtils.getTextFieldLineHeight(param1) * _loc5_;
  }

  static getTextFieldCareLinePosX(param1: TextField): number {
    var _loc2_: number = param1.caretIndex - 1;
    var _loc3_: Rectangle = param1.getCharBoundaries(_loc2_);
    if (_loc3_ == null) {
      return 0;
    }
    return _loc3_.x + _loc3_.width;
  }

  static getVisibleSize(param1: DisplayObject): Rectangle {
    var _loc3_: Rectangle = null;
    var _loc4_: BitmapData = new BitmapData(2000, 2000, true, 0);
    _loc4_.draw(param1);
    _loc3_ = _loc4_.getColorBoundsRect(4278190080, 0, false);
    _loc4_.dispose();
    return new Rectangle(_loc3_.x, _loc3_.y, _loc3_.x + _loc3_.width, _loc3_.y + _loc3_.height);
  }

  static getTextFieldMaxLineWidth(param1: string, param2: TextFormat, param3: boolean): number {
    var _loc5_: any[] = null;
    var _loc4_: TextField = new TextField();
    _loc4_.autoSize = TextFieldAutoSize.LEFT;
    if (param3) {
      param1 = param1.replace("<BR>", "\n");
      param1 = param1.replace("<Br>", "\n");
      param1 = param1.replace("<bR>", "\n");
      param1 = param1.replace("<br>", "\n");
    }
    _loc5_ = param1.split("\n");
    var _loc6_: number = 0;
    var _loc7_: number = 0;
    while (_loc7_ < _loc5_.length) {
      if (param3) {
        _loc4_.htmlText = _loc5_[_loc7_];
      }
      else {
        _loc4_.text = _loc5_[_loc7_];
        _loc4_.setTextFormat(param2);
      }
      _loc6_ = Math.max(_loc6_, _loc4_.width);
      _loc7_++;
    }
    return _loc6_ + 2;
  }

  static isTargetOrContain(param1: DisplayObject, param2: DisplayObject): boolean {
    if (param1 == null) {
      return false;
    }
    if (param1 == param2) {
      return true;
    }
    if ($is(param2, DisplayObjectContainer)) {
      return (param2 as DisplayObjectContainer).contains(param1);
    }
    return false;
  }

  static getPointFromObject(param1: Point, param2: DisplayObject, param3: DisplayObject): Point {
    param1 = param2.localToGlobal(param1);
    return param3.globalToLocal(param1);
  }

  static clearChildren(param1: Sprite): void {
    while (param1.numChildren > 0) {
      param1.removeChildAt(0);
    }
  }

  static getDisplayBitmapData(param1: DisplayObject): BitmapData {
    if ($is(param1, Bitmap)) {
      return (param1 as Bitmap).bitmapData;
    }
    var _loc2_: BitmapData = new BitmapData(param1.width, param1.height, true, 0);
    _loc2_.draw(param1);
    return _loc2_;
  }

  static localizePoint(param1: DisplayObject, param2: DisplayObject, param3: Point = null): Point {
    return param1.globalToLocal(param2.localToGlobal(!!Boolean(param3) ? param3 : new Point(0, 0)));
  }

  static setDisplayPos(param1: DisplayObject, param2: Point): void {
    param1.x = param2.x;
    param1.y = param2.y;
  }

  static changeSize(param1: DisplayObject, param2: number, param3: number): void {
    param2 |= 0; param3 |= 0;
    param1.width = param2;
    param1.height = param3;
  }

  static horizontalArrange(param1: Sprite, param2: number = 1, param3: number = 0, param4: number = 0): void {
    param2 |= 0; param3 = +param3; param4 = +param4;
    var _loc14_: DisplayObject = null;
    var _loc8_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: number = 0;
    _loc14_ = null;
    var _loc5_: number = 0;
    var _loc6_: number = int(DisplayUtils.ZERO_POINT.x);
    var _loc7_: number = int(DisplayUtils.ZERO_POINT.y);
    _loc8_ = 0;
    var _loc9_: number = 0;
    var _loc10_: number = int(Math.ceil(param1.numChildren / param2));
    var _loc11_: number = 0;
    while (_loc11_ < _loc10_) {
      _loc12_ = 0;
      _loc13_ = 0;
      while (_loc13_ < param2) {
        _loc14_ = param1.getChildAt(_loc5_++);
        _loc14_.x = _loc6_;
        _loc14_.y = _loc7_;
        _loc8_ = int(Math.max(_loc8_, _loc6_ + _loc14_.width));
        _loc9_ = int(Math.max(_loc9_, _loc7_ + _loc14_.height));
        _loc6_ = int(_loc6_ + (_loc14_.width + param3));
        if (_loc12_ < _loc14_.height) {
          _loc12_ = int(_loc14_.height);
        }
        if (_loc5_ >= param1.numChildren) {
          DisplayUtils.changeSize(param1, _loc8_, _loc9_);
          return;
        }
        _loc13_++;
      }
      _loc6_ = int(DisplayUtils.ZERO_POINT.x);
      _loc7_ = int(_loc7_ + (_loc12_ + param4));
      _loc11_++;
    }
    DisplayUtils.changeSize(param1, _loc8_, _loc9_);
  }

  static verticalArrange(param1: Sprite, param2: number = 1, param3: number = 0, param4: number = 0): void {
    param2 |= 0; param3 = +param3; param4 = +param4;
    var _loc12_: number = 0;
    var _loc13_: number = 0;
    var _loc14_: DisplayObject = null;
    var _loc5_: number = 0;
    var _loc6_: number = int(DisplayUtils.ZERO_POINT.x);
    var _loc7_: number = int(DisplayUtils.ZERO_POINT.y);
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: number = int(Math.ceil(param1.numChildren / param2));
    var _loc11_: number = 0;
    while (_loc11_ < _loc10_) {
      _loc12_ = 0;
      _loc13_ = 0;
      while (_loc13_ < param2) {
        _loc14_ = param1.getChildAt(_loc5_++);
        _loc14_.x = _loc6_;
        _loc14_.y = _loc7_;
        _loc8_ = int(Math.max(_loc8_, _loc6_ + _loc14_.width));
        _loc9_ = int(Math.max(_loc9_, _loc7_ + _loc14_.height));
        _loc7_ = int(_loc7_ + (_loc14_.height + param4));
        if (_loc12_ < _loc14_.width) {
          _loc12_ = int(_loc14_.width);
        }
        if (_loc5_ >= param1.numChildren) {
          DisplayUtils.changeSize(param1, _loc8_, _loc9_);
          return;
        }
        _loc13_++;
      }
      _loc6_ = int(_loc6_ + (_loc12_ + param3));
      _loc7_ = int(DisplayUtils.ZERO_POINT.y);
      _loc11_++;
    }
    DisplayUtils.changeSize(param1, _loc8_, _loc9_);
  }

}
$class(DisplayUtils, "com.pickgliss.utils.DisplayUtils");
$statics(DisplayUtils, ["ZERO_POINT"], () => {
  DisplayUtils.ZERO_POINT = new Point(0, 0);
});
