// Gerado de `com/pickgliss/ui/controls/container/SimpleTileList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { BoxContainer } from "./BoxContainer";
import { Point } from "@ddt/flash/geom/Point";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { BaseButton } from "../BaseButton";
import { Event } from "@ddt/flash/events/Event";

export class SimpleTileList extends BoxContainer {
  declare startPos: Point;
  declare _column: number;
  declare _arrangeType: number;
  declare _hSpace: number;
  declare _rowNum: number;
  declare _vSpace: number;
  declare _selectedIndex: number;

  constructor(param1: number = 1, param2: number = 0) {
    param1 |= 0; param2 |= 0;
    super();
    this._column = param1;
    this._arrangeType = param2;
  }

  get selectedIndex(): number {
    return this._selectedIndex;
  }

  set selectedIndex(param1: number) {
    param1 |= 0;
    if (this._selectedIndex == param1) {
      return;
    }
    this._selectedIndex = param1;
  }

  get hSpace(): number {
    return this._hSpace;
  }

  set hSpace(param1: number) {
    param1 = +param1;
    this._hSpace = param1;
    this.onProppertiesUpdate();
  }

  get vSpace(): number {
    return this._vSpace;
  }

  set vSpace(param1: number) {
    param1 = +param1;
    this._vSpace = param1;
    this.onProppertiesUpdate();
  }

  addChild<T extends DisplayObject>(param1: T): T {
    param1.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick$SimpleTileList"));
    super.addChild(param1);
    return param1;
  }

  __itemClick$SimpleTileList(param1: MouseEvent): void {
    var _loc2_: DisplayObject = $as(param1.currentTarget, DisplayObject);
    if ($as(_loc2_, BaseButton)) {
      return;
    }
    this._selectedIndex = this.getChildIndex(_loc2_);
  }

  arrange(): void {
    this.caculateRows();
    if (this._arrangeType == 0) {
      this.horizontalArrange();
    }
    else {
      this.verticalArrange();
    }
  }

  horizontalArrange(): void {
    var _loc7_: number = 0;
    var _loc9_: DisplayObject = null;
    var _loc2_: number = 0;
    var _loc4_: number = 0;
    _loc7_ = 0;
    _loc9_ = null;
    _loc2_ = 0;
    var _loc3_: number = 0;
    _loc4_ = 0;
    var _loc5_: number = 0;
    _loc7_ = 0;
    var _loc8_: number = 0;
    _loc9_ = null;
    var _loc1_: number = 0;
    _loc2_ = int(this.startPos.x);
    _loc3_ = int(this.startPos.y);
    _loc4_ = 0;
    _loc5_ = 0;
    var _loc6_: number = 0;
    while (_loc6_ < this._rowNum) {
      _loc7_ = 0;
      _loc8_ = 0;
      while (_loc8_ < this._column) {
        _loc9_ = this.getChildAt(_loc1_++);
        _loc9_.x = _loc2_;
        _loc9_.y = _loc3_;
        _loc4_ = int(Math.max(_loc4_, _loc2_ + _loc9_.width));
        _loc5_ = int(Math.max(_loc5_, _loc3_ + _loc9_.height));
        _loc2_ = int(_loc2_ + (_loc9_.width + this._hSpace));
        if (_loc7_ < _loc9_.height) {
          _loc7_ = int(_loc9_.height);
        }
        if (_loc1_ >= this.numChildren) {
          this.changeSize(_loc4_, _loc5_);
          return;
        }
        _loc8_++;
      }
      _loc2_ = int(this.startPos.x);
      _loc3_ = int(_loc3_ + (_loc7_ + this._vSpace));
      _loc6_++;
    }
    this.changeSize(_loc4_, _loc5_);
    this.dispatchEvent(new Event(Event.RESIZE));
  }

  verticalArrange(): void {
    var _loc2_: number = 0;
    var _loc9_: DisplayObject = null;
    var _loc5_: number = 0;
    var _loc7_: number = 0;
    var _loc8_: number = 0;
    _loc9_ = null;
    var _loc1_: number = 0;
    _loc2_ = int(this.startPos.x);
    var _loc3_: number = int(this.startPos.y);
    var _loc4_: number = 0;
    _loc5_ = 0;
    var _loc6_: number = 0;
    while (_loc6_ < this._rowNum) {
      _loc7_ = 0;
      _loc8_ = 0;
      while (_loc8_ < this._column) {
        _loc9_ = this.getChildAt(_loc1_++);
        _loc9_.x = _loc2_;
        _loc9_.y = _loc3_;
        _loc4_ = int(Math.max(_loc4_, _loc2_ + _loc9_.width));
        _loc5_ = int(Math.max(_loc5_, _loc3_ + _loc9_.height));
        _loc3_ = int(_loc3_ + (_loc9_.height + this._vSpace));
        if (_loc7_ < _loc9_.width) {
          _loc7_ = int(_loc9_.width);
        }
        if (_loc1_ >= this.numChildren) {
          this.changeSize(_loc4_, _loc5_);
          return;
        }
        _loc8_++;
      }
      _loc2_ = int(_loc2_ + (_loc7_ + this._hSpace));
      _loc3_ = int(this.startPos.y);
      _loc6_++;
    }
    this.changeSize(_loc4_, _loc5_);
    this.dispatchEvent(new Event(Event.RESIZE));
  }

  changeSize(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    if (param1 != this._width || param2 != this._height) {
      this.width = param1;
      this.height = param2;
    }
  }

  caculateRows(): void {
    this._rowNum = int(Math.ceil(this.numChildren / this._column));
  }

  dispose(): void {
    var _loc2_: DisplayObject = null;
    var _loc1_: number = 0;
    while (_loc1_ < this.numChildren) {
      _loc2_ = $as(this.getChildAt(_loc1_), DisplayObject);
      _loc2_.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick$SimpleTileList"));
      _loc1_++;
    }
    super.dispose();
  }

}
$class(SimpleTileList, "com.pickgliss.ui.controls.container.SimpleTileList", {
  fields(this: SimpleTileList) {
    this.startPos ??= null;
    this._column ??= 0;
    this._arrangeType ??= 0;
    this._hSpace = 0;
    this._rowNum ??= 0;
    this._vSpace = 0;
    this._selectedIndex ??= 0;
    this.startPos = new Point(0, 0);
  },
  describe: "v:startPos:flash.geom::Point;a:selectedIndex:int:readwrite;a:hSpace:Number:readwrite;a:vSpace:Number:readwrite",
});
