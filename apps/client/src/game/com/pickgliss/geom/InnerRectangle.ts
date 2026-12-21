// Gerado de `com/pickgliss/geom/InnerRectangle.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { LockDirectionTypes } from "./LockDirectionTypes";

export class InnerRectangle {
  declare lockDirection: number;
  declare para1: number;
  declare para2: number;
  declare para3: number;
  declare para4: number;
  declare _outerHeight: number;
  declare _outerWidth: number;
  declare _resultRect: Rectangle;

  constructor(param1: number, param2: number, param3: number, param4: number, param5: number = 0) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0; param5 |= 0;
    $init(this);
    this.para1 = param1;
    this.para2 = param2;
    this.para3 = param3;
    this.para4 = param4;
    this.lockDirection = param5;
  }

  equals(param1: InnerRectangle): boolean {
    if (param1 == null) {
      return false;
    }
    return this.para4 == param1.para4 && this.para1 == param1.para1 && this.lockDirection == param1.lockDirection && this.para2 == param1.para2 && this.para3 == param1.para3;
  }

  getInnerRect(param1: number, param2: number): Rectangle {
    param1 |= 0; param2 |= 0;
    this._outerWidth = param1;
    this._outerHeight = param2;
    return this.calculateCurrent();
  }

  calculateCurrent(): Rectangle {
    var _loc1_: Rectangle = new Rectangle();
    if (this.lockDirection == LockDirectionTypes.UNLOCK) {
      _loc1_.x = this.para1;
      _loc1_.y = this.para3;
      _loc1_.width = this._outerWidth - this.para1 - this.para2;
      _loc1_.height = this._outerHeight - this.para3 - this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.LOCK_T) {
      _loc1_.x = this.para1;
      _loc1_.y = this.para3;
      _loc1_.width = this._outerWidth - this.para1 - this.para2;
      _loc1_.height = this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.LOCK_L) {
      _loc1_.x = this.para1;
      _loc1_.y = this.para3;
      _loc1_.width = this.para2;
      _loc1_.height = this._outerHeight - this.para3 - this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.LOCK_R) {
      _loc1_.x = this._outerWidth - this.para1 - this.para2;
      _loc1_.y = this.para3;
      _loc1_.width = this.para1;
      _loc1_.height = this._outerHeight - this.para3 - this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.LOCK_B) {
      _loc1_.x = this.para1;
      _loc1_.y = this._outerHeight - this.para3 - this.para4;
      _loc1_.width = this._outerWidth - this.para1 - this.para2;
      _loc1_.height = this.para3;
    }
    else if (this.lockDirection == LockDirectionTypes.NO_SCALE_T) {
      _loc1_.x = (this._outerWidth - this.para1) / 2 + this.para4;
      _loc1_.y = this.para3;
      _loc1_.width = this.para1;
      _loc1_.height = this.para2;
    }
    else if (this.lockDirection == LockDirectionTypes.NO_SCALE_B) {
      _loc1_.x = (this._outerWidth - this.para1) / 2 + this.para3;
      _loc1_.y = this._outerHeight - this.para4 - this.para2;
      _loc1_.width = this.para1;
      _loc1_.height = this.para2;
    }
    else if (this.lockDirection == LockDirectionTypes.NO_SCALE_L) {
      _loc1_.x = this.para1;
      _loc1_.y = (this._outerHeight - this.para4) / 2 + this.para2;
      _loc1_.width = this.para3;
      _loc1_.height = this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.NO_SCALE_R) {
      _loc1_.x = this._outerWidth - this.para2 - this.para3;
      _loc1_.y = (this._outerHeight - this.para3) / 2 + this.para1;
      _loc1_.width = this.para3;
      _loc1_.height = this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.NO_SCALE_TL) {
      _loc1_.x = this.para1;
      _loc1_.y = this.para3;
      _loc1_.width = this.para2;
      _loc1_.height = this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.NO_SCALE_TR) {
      _loc1_.x = this._outerWidth - this.para1 - this.para2;
      _loc1_.y = this.para3;
      _loc1_.width = this.para1;
      _loc1_.height = this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.NO_SCALE_BL) {
      _loc1_.x = this.para1;
      _loc1_.y = this._outerHeight - this.para4 - this.para3;
      _loc1_.width = this.para2;
      _loc1_.height = this.para3;
    }
    else if (this.lockDirection == LockDirectionTypes.NO_SCALE_BR) {
      _loc1_.x = this._outerWidth - this.para1 - this.para2;
      _loc1_.y = this._outerHeight - this.para4 - this.para3;
      _loc1_.width = this.para1;
      _loc1_.height = this.para3;
    }
    else if (this.lockDirection == LockDirectionTypes.UNLOCK_OUTSIDE) {
      _loc1_.x = -this.para1;
      _loc1_.y = -this.para3;
      _loc1_.width = this._outerWidth + this.para1 + this.para2;
      _loc1_.height = this._outerHeight + this.para4 + this.para3;
    }
    else if (this.lockDirection == LockDirectionTypes.NO_SCALE_C) {
      _loc1_.x = (this._outerWidth - this.para2) / 2 + this.para1;
      _loc1_.y = (this._outerHeight - this.para4) / 2 + this.para3;
      _loc1_.width = this.para2;
      _loc1_.height = this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.LOCK_TL) {
      _loc1_.x = this.para1;
      _loc1_.y = this.para2;
      _loc1_.width = this._outerWidth - this.para3;
      _loc1_.height = this._outerHeight - this.para4;
    }
    else if (this.lockDirection == LockDirectionTypes.LOCK_OUTER_DOWN) {
      _loc1_.x = this.para1;
      _loc1_.y = this.para2;
      _loc1_.width = this._outerWidth - this.para3;
      _loc1_.height = this.para4;
    }
    return _loc1_;
  }

}
$class(InnerRectangle, "com.pickgliss.geom.InnerRectangle", {
  fields(this: InnerRectangle) {
    this.lockDirection ??= 0;
    this.para1 ??= 0;
    this.para2 ??= 0;
    this.para3 ??= 0;
    this.para4 ??= 0;
    this._outerHeight ??= 0;
    this._outerWidth ??= 0;
    this._resultRect ??= null;
  },
  describe: "v:lockDirection:int;v:para1:int;v:para2:int;v:para3:int;v:para4:int",
});
