// Gerado de `com/pickgliss/effect/AlphaShinerAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m } from "@ddt/flash/as3";
import { BaseEffect } from "./BaseEffect";
import { Shape } from "@ddt/flash/display/Shape";
import { Sprite } from "@ddt/flash/display/Sprite";
import { TweenMax } from "../../greensock/TweenMax";
import { ObjectUtils } from "../utils/ObjectUtils";
import { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import { Sine } from "../../greensock/easing/Sine";
import { EffectUtils } from "../utils/EffectUtils";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { GradientType } from "@ddt/flash/display/GradientType";
import { SpreadMethod } from "@ddt/flash/display/SpreadMethod";
import { InterpolationMethod } from "@ddt/flash/display/InterpolationMethod";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class AlphaShinerAnimation extends BaseEffect {
  declare _addGlowEffect: boolean;
  declare _alphas: any[];
  declare _colors: any[];
  declare _glowBlurWidth: number;
  declare _glowColorName: string;
  declare _glowStrength: number;
  declare _isLoop: boolean;
  declare _maskHeight: number;
  declare _maskShape: Shape;
  declare _maskWidth: number;
  declare _percent: any[];
  declare _shineAnimationContainer: Sprite;
  declare _sourceBitmap: Bitmap;
  declare _shineBitmapContainer: Sprite;
  declare _shineIntensity: number;
  declare _shineMoveSpeed: number;
  declare _shineWidth: number;

  static readonly SPEED: string = "speed";
  static readonly INTENSITY: string = "intensity";
  static readonly WIDTH: string = "width";
  static readonly EFFECT: string = "effect";
  static readonly COLOR: string = "color";
  static readonly BLUR_WIDTH: string = "blurWidth";
  static readonly IS_LOOP: string = "isLoop";
  static readonly STRENGTH: string = "strength";

  constructor(param1: number) {
    param1 |= 0;
    super(param1);
  }

  dispose(): void {
    TweenMax.killTweensOf(this._maskShape);
    ObjectUtils.disposeObject(this._shineAnimationContainer);
    ObjectUtils.disposeObject(this._sourceBitmap);
    ObjectUtils.disposeObject(this._shineBitmapContainer);
    this._shineAnimationContainer = null;
    this._sourceBitmap = null;
    this._shineBitmapContainer = null;
    super.dispose();
  }

  initEffect(param1: DisplayObject, param2: any[]): void {
    super.initEffect(param1, param2);
    var _loc3_: any = param2[0];
    if (_loc3_) {
      if (_loc3_[AlphaShinerAnimation.SPEED]) {
        this._shineMoveSpeed = Number(_loc3_[AlphaShinerAnimation.SPEED]);
      }
      if (_loc3_[AlphaShinerAnimation.INTENSITY]) {
        this._shineIntensity = Number(_loc3_[AlphaShinerAnimation.INTENSITY]);
      }
      if (_loc3_[AlphaShinerAnimation.WIDTH]) {
        this._shineWidth = Number(_loc3_[AlphaShinerAnimation.WIDTH]);
      }
      if (_loc3_[AlphaShinerAnimation.EFFECT]) {
        this._addGlowEffect = _loc3_[AlphaShinerAnimation.EFFECT];
      }
      if (_loc3_[AlphaShinerAnimation.COLOR]) {
        this._glowColorName = _loc3_[AlphaShinerAnimation.COLOR];
      }
      if (_loc3_[AlphaShinerAnimation.BLUR_WIDTH]) {
        this._glowBlurWidth = Number(_loc3_[AlphaShinerAnimation.BLUR_WIDTH]);
      }
      if (_loc3_[AlphaShinerAnimation.IS_LOOP]) {
        this._isLoop = _loc3_[AlphaShinerAnimation.IS_LOOP];
      }
      if (_loc3_[AlphaShinerAnimation.STRENGTH]) {
        this._glowStrength = Number(_loc3_[AlphaShinerAnimation.STRENGTH]);
      }
    }
    this.image_shiner(this._shineMoveSpeed, this._shineIntensity, this._shineWidth, this._addGlowEffect, this._glowColorName, this._glowBlurWidth, this._glowStrength, this._isLoop);
  }

  play(): void {
    if (TweenMax.isTweening(this._maskShape)) {
      return;
    }
    super.play();
    if (!($is(this.target, DisplayObjectContainer))) {
      this._shineAnimationContainer.x = this.target.x;
      this._shineAnimationContainer.y = this.target.y;
      this.target.parent.addChild(this._shineAnimationContainer);
    }
    else {
      (this.target as DisplayObjectContainer).addChild(this._shineAnimationContainer);
    }
    if (this._isLoop) {
      TweenMax.to(this._maskShape, this._shineMoveSpeed, { "startAt": { "alpha": 0 }, "alpha": 1, "yoyo": true, "repeat": -1, "ease": $m(Sine, "easeOut") });
    }
    else {
      TweenMax.to(this._maskShape, this._shineMoveSpeed, { "startAt": { "alpha": 0 }, "alpha": 1, "ease": $m(Sine, "easeOut") });
    }
  }

  stop(): void {
    super.stop();
    if (!this._shineAnimationContainer.parent) {
      return;
    }
    this._shineAnimationContainer.parent.removeChild(this._shineAnimationContainer);
    this._maskShape.alpha = 0;
    TweenMax.killTweensOf(this._maskShape);
  }

  image_shiner(param1: number, param2: number, param3: number, param4: boolean, param5: string, param6: number, param7: number, param8: boolean): void {
    param1 = +param1; param2 = +param2; param3 = +param3; param6 = +param6; param7 = +param7;
    this._shineAnimationContainer = new Sprite();
    this._shineBitmapContainer = new Sprite();
    this._sourceBitmap = EffectUtils.creatMcToBitmap(this.target, 16711680);
    this._shineBitmapContainer.addChild(this._sourceBitmap);
    this._shineAnimationContainer.addChild(this._shineBitmapContainer);
    EffectUtils.imageShiner(this._shineAnimationContainer, param2);
    EffectUtils.imageGlower(this._shineBitmapContainer, param7, param6, 15, param5);
    this.linear_fade(param3, param1, 60);
  }

  linear_fade(param1: number, param2: number, param3: number): void {
    param1 = +param1; param2 = +param2; param3 = +param3;
    this._maskShape.cacheAsBitmap = true;
    this._shineAnimationContainer.cacheAsBitmap = true;
    this._shineAnimationContainer.mask = this._maskShape;
    this._maskWidth = this._shineAnimationContainer.width + param3;
    this._maskHeight = this._shineAnimationContainer.height + param3;
    this._maskShape.x = this._shineAnimationContainer.x - param3 / 2;
    this._maskShape.y = this._shineAnimationContainer.y - param3 / 2;
    this._colors = [16777215, 16777215];
    this._alphas = [100, 100];
    this._percent = [0, 255];
    var _loc4_: Matrix = new Matrix();
    _loc4_.createGradientBox(this._maskWidth, this._maskHeight, 0, (this._maskWidth - this._shineWidth) / 2, 0);
    this._maskShape.graphics.beginGradientFill(GradientType.RADIAL, this._colors, this._alphas, this._percent, _loc4_, SpreadMethod.PAD, InterpolationMethod.LINEAR_RGB);
    this._maskShape.graphics.drawRect(0, 0, this._maskWidth, this._maskHeight);
    this._maskShape.graphics.endFill();
    this._shineAnimationContainer.addChild(this._maskShape);
  }

}
$class(AlphaShinerAnimation, "com.pickgliss.effect.AlphaShinerAnimation", {
  fields(this: AlphaShinerAnimation) {
    this._addGlowEffect = true;
    this._alphas ??= null;
    this._colors ??= null;
    this._glowBlurWidth = 3;
    this._glowColorName = "blue";
    this._glowStrength = 1;
    this._isLoop = true;
    this._maskHeight ??= NaN;
    this._maskShape ??= null;
    this._maskWidth ??= NaN;
    this._percent ??= null;
    this._shineAnimationContainer ??= null;
    this._sourceBitmap ??= null;
    this._shineBitmapContainer ??= null;
    this._shineIntensity = 30;
    this._shineMoveSpeed = 0.75;
    this._shineWidth = 100;
    this._maskShape = new Shape();
  },
});
