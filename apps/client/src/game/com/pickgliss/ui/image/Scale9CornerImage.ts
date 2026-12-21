// Gerado de `com/pickgliss/ui/image/Scale9CornerImage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Image } from "./Image";
import { ComponentFactory } from "../ComponentFactory";
import { Component } from "../core/Component";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { ObjectUtils } from "../../utils/ObjectUtils";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class Scale9CornerImage extends Image {
  declare _imageLinks: any[];
  declare _images: BitmapData[];

  constructor() {
    super();
  }

  dispose(): void {
    this.graphics.clear();
    this.removeImages();
    this._images = null;
    this._imageLinks = null;
    super.dispose();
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
    this._images = [];
    var _loc1_: number = 0;
    while (_loc1_ < this._imageLinks.length) {
      this._images.push(ComponentFactory.Instance.creatBitmapData(this._imageLinks[_loc1_]));
      _loc1_++;
    }
  }

  drawImage(): void {
    this.graphics.clear();
    var _loc1_: Matrix = new Matrix();
    _loc1_.tx = 0;
    _loc1_.ty = 0;
    this.graphics.beginBitmapFill(this._images[0], _loc1_);
    this.graphics.drawRect(0, 0, this._images[0].width, this._images[0].height);
    _loc1_.tx = this._images[0].width;
    _loc1_.ty = 0;
    this.graphics.beginBitmapFill(this._images[1], _loc1_);
    this.graphics.drawRect(this._images[0].width, 0, this._width - this._images[0].width - this._images[2].width, this._images[1].height);
    _loc1_.tx = this._width - this._images[2].width;
    _loc1_.ty = 0;
    this.graphics.beginBitmapFill(this._images[2], _loc1_);
    this.graphics.drawRect(this._width - this._images[2].width, 0, this._images[2].width, this._images[2].height);
    _loc1_.tx = 0;
    _loc1_.ty = this._images[0].height;
    this.graphics.beginBitmapFill(this._images[3], _loc1_);
    this.graphics.drawRect(0, this._images[0].height, this._images[3].width, this._height - this._images[0].height - this._images[6].height);
    _loc1_.tx = this._images[0].width;
    _loc1_.ty = this._images[0].height;
    this.graphics.beginBitmapFill(this._images[4], _loc1_);
    this.graphics.drawRect(this._images[0].width, this._images[0].height, this._width - this._images[0].width - this._images[2].width, this._height - this._images[0].height - this._images[6].height);
    _loc1_.tx = this._width - this._images[5].width;
    _loc1_.ty = this._images[2].height;
    this.graphics.beginBitmapFill(this._images[5], _loc1_);
    this.graphics.drawRect(this._width - this._images[5].width, this._images[2].height, this._images[5].width, this._height - this._images[2].height - this._images[8].height);
    _loc1_.tx = 0;
    _loc1_.ty = this._height - this._images[6].height;
    this.graphics.beginBitmapFill(this._images[6], _loc1_);
    this.graphics.drawRect(0, this._height - this._images[6].height, this._images[6].width, this._images[6].height);
    _loc1_.tx = this._images[6].width;
    _loc1_.ty = this._height - this._images[7].height;
    this.graphics.beginBitmapFill(this._images[7], _loc1_);
    this.graphics.drawRect(this._images[6].width, this._height - this._images[7].height, this._width - this._images[6].width - this._images[8].width, this._images[7].height);
    _loc1_.tx = this._width - this._images[8].width;
    _loc1_.ty = this._height - this._images[8].height;
    this.graphics.beginBitmapFill(this._images[8], _loc1_);
    this.graphics.drawRect(this._width - this._images[8].width, this._height - this._images[8].height, this._images[8].width, this._images[8].height);
    this.graphics.endFill();
  }

  removeImages(): void {
    if (this._images == null) {
      return;
    }
    this.graphics.clear();
    var _loc1_: number = 0;
    while (_loc1_ < this._images.length) {
      ObjectUtils.disposeObject(this._images[_loc1_]);
      _loc1_++;
    }
  }

}
$class(Scale9CornerImage, "com.pickgliss.ui.image.Scale9CornerImage", {
  fields(this: Scale9CornerImage) {
    this._imageLinks ??= null;
    this._images ??= null;
  },
});
