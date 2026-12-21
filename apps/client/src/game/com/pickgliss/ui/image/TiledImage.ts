// Gerado de `com/pickgliss/ui/image/TiledImage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Image } from "./Image";
import { ComponentFactory } from "../ComponentFactory";
import { Component } from "../core/Component";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { ObjectUtils } from "../../utils/ObjectUtils";
import type { BitmapData } from "@ddt/flash/display/BitmapData";

export class TiledImage extends Image {
  declare _imageLink: string;
  declare _image: BitmapData;

  constructor() {
    super();
  }

  resetDisplay(): void {
    this.removeImages();
    this.creatImages();
  }

  creatImages(): void {
    this._image = ComponentFactory.Instance.creatBitmapData(this._resourceLink);
  }

  updateSize(): void {
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height)) {
      this.drawImage();
    }
  }

  drawImage(): void {
    this.graphics.clear();
    var _loc1_: Matrix = new Matrix();
    _loc1_.tx = 0;
    _loc1_.ty = 0;
    this.graphics.beginBitmapFill(this._image, _loc1_);
    this.graphics.drawRect(0, 0, this.width, this.height);
    this.graphics.endFill();
  }

  removeImages(): void {
    if (this._image == null) {
      return;
    }
    this.graphics.clear();
    ObjectUtils.disposeObject(this._image);
  }

  dispose(): void {
    this.graphics.clear();
    this.removeImages();
    this._image = null;
    super.dispose();
  }

}
$class(TiledImage, "com.pickgliss.ui.image.TiledImage", {
  fields(this: TiledImage) {
    this._imageLink ??= null;
    this._image ??= null;
  },
});
