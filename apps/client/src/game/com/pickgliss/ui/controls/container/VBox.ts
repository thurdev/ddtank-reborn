// Gerado de `com/pickgliss/ui/controls/container/VBox.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BoxContainer } from "./BoxContainer";
import { Event } from "@ddt/flash/events/Event";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class VBox extends BoxContainer {
  constructor() {
    super();
  }

  arrange(): void {
    var _loc4_: DisplayObject = null;
    var _loc3_: number = 0;
    _loc4_ = null;
    this._width = 0;
    this._height = 0;
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    _loc3_ = 0;
    while (_loc3_ < this._childrenList.length) {
      _loc4_ = this._childrenList[_loc3_];
      _loc4_.y = _loc1_;
      _loc1_ += this.getItemHeight(_loc4_);
      _loc1_ += this._spacing;
      if (this._autoSize == BoxContainer.CENTER && _loc3_ != 0) {
        _loc2_ = this._childrenList[0].x - (_loc4_.width - this._childrenList[0].width) / 2;
      }
      else if (this._autoSize == BoxContainer.RIGHT_OR_BOTTOM && _loc3_ != 0) {
        _loc2_ = this._childrenList[0].x - (_loc4_.width - this._childrenList[0].width);
      }
      else {
        _loc2_ = _loc4_.x;
      }
      _loc4_.x = _loc2_;
      this._height += this.getItemHeight(_loc4_);
      this._width = Math.max(this._width, _loc4_.width);
      _loc3_++;
    }
    this._height += this._spacing * (this.numChildren - 1);
    this._height = Math.max(0, this._height);
    this.dispatchEvent(new Event(Event.RESIZE));
  }

  getItemHeight(param1: DisplayObject): number {
    if (this.isStrictSize) {
      return this._strictSize;
    }
    return param1.height;
  }

}
$class(VBox, "com.pickgliss.ui.controls.container.VBox");
