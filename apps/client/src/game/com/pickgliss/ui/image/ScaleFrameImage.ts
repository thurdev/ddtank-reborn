// Gerado de `com/pickgliss/ui/image/ScaleFrameImage.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, uint } from "@ddt/flash/as3";
import { Image } from "./Image";
import { MovieImage } from "./MovieImage";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Component } from "../core/Component";
import { ComponentFactory } from "../ComponentFactory";
import { StringUtils } from "../../utils/StringUtils";
import { ObjectUtils } from "../../utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ScaleFrameImage extends Image {
  declare _currentFrame: number;
  declare _fillAlphaRect: boolean;
  declare _imageLinks: any[];
  declare _images: DisplayObject[];

  static readonly P_fillAlphaRect: string = "fillAlphaRect";

  constructor() {
    super();
  }

  dispose(): void {
    this.removeImages();
    this._images = null;
    this._imageLinks = null;
    super.dispose();
  }

  set fillAlphaRect(param1: boolean) {
    if (this._fillAlphaRect == param1) {
      return;
    }
    this._fillAlphaRect = param1;
    this.onPropertiesChanged(ScaleFrameImage.P_fillAlphaRect);
  }

  get getFrame(): number {
    return this._currentFrame;
  }

  setFrame(param1: number): void {
    param1 |= 0;
    super.setFrame(param1);
    this._currentFrame = uint(param1);
    var _loc2_: number = 0;
    while (_loc2_ < this._images.length) {
      if (this._images[_loc2_] != null) {
        if (param1 - 1 == _loc2_) {
          this.addChild(this._images[_loc2_]);
          if ($is(this._images[_loc2_], MovieImage)) {
            ($as(($as(this._images[_loc2_], MovieImage)).display, MovieClip)).gotoAndPlay(1);
          }
          if (this._width != Math.round(this._images[_loc2_].width)) {
            this._width = Math.round(this._images[_loc2_].width);
            this._changedPropeties.set(Component.P_width, true);
          }
        }
        else if (this._images[_loc2_] && this._images[_loc2_].parent) {
          this.removeChild(this._images[_loc2_]);
        }
      }
      _loc2_++;
    }
    this.fillRect();
  }

  fillRect(): void {
    if (this._fillAlphaRect) {
      this.graphics.beginFill(16711935, 0);
      this.graphics.drawRect(0, 0, this._width, this._height);
      this.graphics.endFill();
    }
  }

  init(): void {
    super.init();
  }

  resetDisplay(): void {
    this._imageLinks = ComponentFactory.parasArgs(this._resourceLink);
    this.removeImages();
    this.fillImages();
    this.creatFrameImage(0);
  }

  updateSize(): void {
    var _loc1_: number = 0;
    if (this._images == null) {
      return;
    }
    if (this._changedPropeties.get(Component.P_width) || this._changedPropeties.get(Component.P_height)) {
      _loc1_ = 0;
      while (_loc1_ < this._images.length) {
        if (this._images[_loc1_] != null) {
          this._images[_loc1_].width = this._width;
          this._images[_loc1_].height = this._height;
        }
        _loc1_++;
      }
    }
  }

  fillImages(): void {
    this._images = [];
    var _loc1_: number = 0;
    while (_loc1_ < this._imageLinks.length) {
      this._images.push(null);
      _loc1_++;
    }
  }

  creatFrameImage(param1: number): void {
    param1 |= 0;
    var _loc2_: number = 0;
    var _loc3_: DisplayObject = null;
    _loc2_ = 0;
    _loc3_ = null;
    _loc2_ = 0;
    while (_loc2_ < this._imageLinks.length) {
      if (!StringUtils.isEmpty(this._imageLinks[_loc2_]) && this._images[_loc2_] == null) {
        _loc3_ = ComponentFactory.Instance.creat(this._imageLinks[_loc2_]);
        this._width = Math.max(this._width, _loc3_.width);
        this._height = Math.max(this._height, _loc3_.height);
        this._images[_loc2_] = _loc3_;
        this.addChild(_loc3_);
      }
      _loc2_++;
    }
  }

  getFrameImage(param1: number): DisplayObject {
    param1 |= 0;
    return this._images[param1];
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

  get totalFrames(): number {
    return this._images.length;
  }

}
$class(ScaleFrameImage, "com.pickgliss.ui.image.ScaleFrameImage", {
  fields(this: ScaleFrameImage) {
    this._currentFrame ??= 0;
    this._fillAlphaRect ??= false;
    this._imageLinks ??= null;
    this._images ??= null;
  },
  describe: "a:fillAlphaRect:Boolean:writeonly;a:getFrame:uint:readonly;a:totalFrames:int:readonly",
});
