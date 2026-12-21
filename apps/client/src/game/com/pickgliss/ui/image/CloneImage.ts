// Gerado de `com/pickgliss/ui/image/CloneImage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { Image } from "./Image";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ClassUtils } from "../../utils/ClassUtils";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { Component } from "../core/Component";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class CloneImage extends Image {
  declare _brush: BitmapData;
  declare _direction: number;
  declare _gape: number;
  declare _brushHeight: number;
  declare _brushWidth: number;

  static readonly P_direction: string = "direction";
  static readonly P_gape: string = "gape";

  constructor() {
    super();
  }

  set direction(param1: number) {
    param1 |= 0;
    if (this._direction == param1) {
      return;
    }
    this._direction = param1;
    this.onPropertiesChanged(CloneImage.P_direction);
  }

  dispose(): void {
    this.graphics.clear();
    ObjectUtils.disposeObject(this._brush);
    this._brush = null;
    super.dispose();
  }

  set gape(param1: number) {
    param1 |= 0;
    if (this._gape == param1) {
      return;
    }
    this._gape = param1;
    this.onPropertiesChanged(CloneImage.P_gape);
  }

  resetDisplay(): void {
    this.graphics.clear();
    this._brushWidth = this._width;
    this._brushHeight = this._height;
    this._brush = ClassUtils.CreatInstance(this._resourceLink, [0, 0]);
  }

  updateSize(): void {
    var _loc1_: number = 0;
    var _loc2_: Matrix = null;
    var _loc3_: number = 0;
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(CloneImage.P_direction) || this._changedPropeties.get(CloneImage.P_gape)) {
      _loc1_ = 0;
      if (this._direction != -1) {
        if (this._direction == 1) {
          _loc1_ = int(this._height / this._brush.height);
        }
        else {
          _loc1_ = int(this._width / this._brush.width);
        }
      }
      this.graphics.clear();
      this.graphics.beginBitmapFill(this._brush);
      _loc2_ = new Matrix();
      _loc3_ = 0;
      while (_loc3_ < _loc1_) {
        if (this._direction == 1) {
          this.graphics.drawRect(0, _loc3_ * this._brush.height + this._gape, this._brush.width, this._brush.height);
        }
        else if (this._direction > 1) {
          this.graphics.drawRect(_loc3_ * this._brush.width + this._gape, 0, this._brush.width, this._brush.height);
        }
        else {
          this.graphics.drawRect(0, 0, this._brush.width, this._brush.height);
        }
        _loc3_++;
      }
      this.graphics.endFill();
    }
  }

}
$class(CloneImage, "com.pickgliss.ui.image.CloneImage", {
  fields(this: CloneImage) {
    this._brush ??= null;
    this._direction = -1;
    this._gape = 0;
    this._brushHeight ??= NaN;
    this._brushWidth ??= NaN;
  },
  describe: "a:direction:int:writeonly;a:gape:int:writeonly",
});
