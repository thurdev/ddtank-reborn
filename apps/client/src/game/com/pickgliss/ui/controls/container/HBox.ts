// Gerado de `com/pickgliss/ui/controls/container/HBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BoxContainer } from "./BoxContainer";
import { Event } from "@ddt/flash/events/Event";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class HBox extends BoxContainer {
  constructor() {
    super();
  }

  arrange(): void {
    var _loc4_: DisplayObject = null;
    _loc4_ = null;
    this._width = 0;
    this._height = 0;
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    while (_loc3_ < this._childrenList.length) {
      _loc4_ = this._childrenList[_loc3_];
      _loc4_.x = _loc1_;
      _loc1_ += this.getItemWidth(_loc4_);
      _loc1_ += this._spacing;
      if (this._autoSize == BoxContainer.CENTER && _loc3_ != 0) {
        _loc2_ = this._childrenList[0].y - (_loc4_.height - this._childrenList[0].height) / 2;
      }
      else if (this._autoSize == BoxContainer.RIGHT_OR_BOTTOM && _loc3_ != 0) {
        _loc2_ = this._childrenList[0].y - (_loc4_.height - this._childrenList[0].height);
      }
      else {
        _loc2_ = this._childrenList[0].y;
      }
      _loc4_.y = _loc2_;
      this._width += this.getItemWidth(_loc4_);
      this._height = Math.max(this._height, _loc4_.height);
      _loc3_++;
    }
    this._width += this._spacing * (this.numChildren - 1);
    this._width = Math.max(0, this._width);
    this.dispatchEvent(new Event(Event.RESIZE));
  }

  getItemWidth(param1: DisplayObject): number {
    if (this.isStrictSize) {
      return this._strictSize;
    }
    return param1.width;
  }

}
$class(HBox, "com.pickgliss.ui.controls.container.HBox");
