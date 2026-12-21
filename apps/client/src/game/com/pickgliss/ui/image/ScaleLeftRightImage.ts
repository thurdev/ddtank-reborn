// Gerado de `com/pickgliss/ui/image/ScaleLeftRightImage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Image } from "./Image";
import { ComponentFactory } from "../ComponentFactory";
import { Component } from "../core/Component";
import { ObjectUtils } from "../../utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ScaleLeftRightImage extends Image {
  declare _bitmaps: Bitmap[];
  declare _imageLinks: any[];

  constructor() {
    super();
  }

  dispose(): void {
    this.removeImages();
    this.graphics.clear();
    this._bitmaps = null;
    super.dispose();
  }

  addChildren(): void {
    if (this._bitmaps == null) {
      return;
    }
    this.addChild(this._bitmaps[0]);
    this.addChild(this._bitmaps[2]);
  }

  resetDisplay(): void {
    this._imageLinks = ComponentFactory.parasArgs(this._resourceLink);
    this.removeImages();
    this.creatImages();
  }

  updateSize(): void {
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height)) {
      this.drawImage();
    }
  }

  creatImages(): void {
    var _loc2_: Bitmap = null;
    this._bitmaps = [];
    var _loc1_: number = 0;
    while (_loc1_ < this._imageLinks.length) {
      _loc2_ = ComponentFactory.Instance.creat(this._imageLinks[_loc1_]);
      this._bitmaps.push(_loc2_);
      _loc1_++;
    }
    this._height = this._bitmaps[1].bitmapData.height;
    this._changedPropeties.set(Component.P_height, true);
  }

  drawImage(): void {
    this.graphics.clear();
    this.graphics.beginBitmapFill(this._bitmaps[1].bitmapData);
    this.graphics.drawRect(this._bitmaps[0].width, 0, this._width - this._bitmaps[0].width - this._bitmaps[2].width, this._height);
    this.graphics.endFill();
    this._bitmaps[2].x = this._width - this._bitmaps[2].width;
  }

  removeImages(): void {
    if (this._bitmaps == null) {
      return;
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._bitmaps.length) {
      ObjectUtils.disposeObject(this._bitmaps[_loc1_]);
      _loc1_++;
    }
  }

}
$class(ScaleLeftRightImage, "com.pickgliss.ui.image.ScaleLeftRightImage", {
  fields(this: ScaleLeftRightImage) {
    this._bitmaps ??= null;
    this._imageLinks ??= null;
  },
});
