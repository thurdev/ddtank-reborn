// Gerado de `com/pickgliss/ui/image/MutipleImage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Image } from "./Image";
import { ObjectUtils } from "../../utils/ObjectUtils";
import { ComponentFactory } from "../ComponentFactory";
import { ClassUtils } from "../../utils/ClassUtils";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Component } from "../core/Component";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { InnerRectangle } from "../../geom/InnerRectangle";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class MutipleImage extends Image {
  declare _imageLinks: any[];
  declare _imageRectString: string;
  declare _images: DisplayObject[];
  declare _imagesRect: InnerRectangle[];

  static readonly P_imageRect: string = "imagesRect";

  constructor() {
    super();
  }

  dispose(): void {
    var _loc1_: number = 0;
    if (this._images) {
      _loc1_ = 0;
      while (_loc1_ < this._images.length) {
        ObjectUtils.disposeObject(this._images[_loc1_]);
        _loc1_++;
      }
    }
    this._images = null;
    this._imagesRect = null;
    super.dispose();
  }

  set imageRectString(param1: string) {
    if (this._imageRectString == param1) {
      return;
    }
    this._imagesRect = [];
    this._imageRectString = param1;
    var _loc2_: any[] = ComponentFactory.parasArgs(this._imageRectString);
    var _loc3_: number = 0;
    while (_loc3_ < _loc2_.length) {
      if (String(_loc2_[_loc3_]) == "") {
        this._imagesRect.push(null);
      }
      else {
        this._imagesRect.push(ClassUtils.CreatInstance(ClassUtils.INNERRECTANGLE, String(_loc2_[_loc3_]).split("|")));
      }
      _loc3_++;
    }
    this.onPropertiesChanged(MutipleImage.P_imageRect);
  }

  addChildren(): void {
    super.addChildren();
    if (this._images == null) {
      return;
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._images.length) {
      (this._display as Sprite).addChild(this._images[_loc1_]);
      _loc1_++;
    }
  }

  init(): void {
    this._display = new Sprite();
    super.init();
  }

  resetDisplay(): void {
    this._imageLinks = ComponentFactory.parasArgs(this._resourceLink);
    this.removeImages();
    this.creatImages();
  }

  updateSize(): void {
    var _loc1_: number = 0;
    var _loc2_: Rectangle = null;
    _loc1_ = 0;
    _loc2_ = null;
    if (this._images == null) {
      return;
    }
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height) || this._changedPropeties.get(MutipleImage.P_imageRect)) {
      _loc1_ = 0;
      while (_loc1_ < this._images.length) {
        if (this._imagesRect && this._imagesRect[_loc1_]) {
          _loc2_ = this._imagesRect[_loc1_].getInnerRect(this._width, this._height);
          this._images[_loc1_].x = _loc2_.x;
          this._images[_loc1_].y = _loc2_.y;
          this._images[_loc1_].height = _loc2_.height;
          this._images[_loc1_].width = _loc2_.width;
        }
        else {
          this._images[_loc1_].width = this._width;
          this._images[_loc1_].height = this._height;
        }
        _loc1_++;
      }
    }
  }

  creatImages(): void {
    var _loc2_: DisplayObject = null;
    var _loc3_: any[] = null;
    this._images = [];
    var _loc1_: number = 0;
    while (_loc1_ < this._imageLinks.length) {
      _loc3_ = String(this._imageLinks[_loc1_]).split("|");
      _loc2_ = ComponentFactory.Instance.creat(_loc3_[0]);
      this._images.push(_loc2_);
      _loc1_++;
    }
  }

  removeImages(): void {
    if (this._images == null) {
      return;
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._images.length) {
      ObjectUtils.disposeObject(this._images[_loc1_]);
      _loc1_++;
    }
  }

}
$class(MutipleImage, "com.pickgliss.ui.image.MutipleImage", {
  fields(this: MutipleImage) {
    this._imageLinks ??= null;
    this._imageRectString ??= null;
    this._images ??= null;
    this._imagesRect ??= null;
  },
  describe: "a:imageRectString:String:writeonly",
});
