// Gerado de `com/pickgliss/effect/ShinerAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseEffect } from "./BaseEffect";
import { Shape } from "@ddt/flash/display/Shape";
import { Sprite } from "@ddt/flash/display/Sprite";
import { StageReferance } from "../toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../utils/ObjectUtils";
import { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import { EffectUtils } from "../utils/EffectUtils";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { GradientType } from "@ddt/flash/display/GradientType";
import { SpreadMethod } from "@ddt/flash/display/SpreadMethod";
import { InterpolationMethod } from "@ddt/flash/display/InterpolationMethod";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShinerAnimation extends BaseEffect {
  declare _addGlowEffect: boolean;
  declare _alphas: any[];
  declare _colors: any[];
  declare _currentPosition: number;
  declare _endPosition: number;
  declare _isFinish: boolean;
  declare _glowBlurWidth: number;
  declare _glowColorName: string;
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
  declare _startPosition: number;

  static readonly SPEED: string = "speed";
  static readonly INTENSITY: string = "intensity";
  static readonly WIDTH: string = "width";
  static readonly EFFECT: string = "effect";
  static readonly COLOR: string = "color";
  static readonly BLUR_WIDTH: string = "blurWidth";
  static readonly IS_LOOP: string = "isLoop";

  constructor(param1: number) {
    param1 |= 0;
    super(param1);
  }

  dispose(): void {
    StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "onRenderAnimation"));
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
      if (_loc3_[ShinerAnimation.SPEED]) {
        this._shineMoveSpeed = Number(_loc3_[ShinerAnimation.SPEED]);
      }
      if (_loc3_[ShinerAnimation.INTENSITY]) {
        this._shineIntensity = Number(_loc3_[ShinerAnimation.INTENSITY]);
      }
      if (_loc3_[ShinerAnimation.WIDTH]) {
        this._shineWidth = Number(_loc3_[ShinerAnimation.WIDTH]);
      }
      if (_loc3_[ShinerAnimation.EFFECT]) {
        this._addGlowEffect = _loc3_[ShinerAnimation.EFFECT];
      }
      if (_loc3_[ShinerAnimation.COLOR]) {
        this._glowColorName = _loc3_[ShinerAnimation.COLOR];
      }
      if (_loc3_[ShinerAnimation.BLUR_WIDTH]) {
        this._glowBlurWidth = Number(_loc3_[ShinerAnimation.BLUR_WIDTH]);
      }
      if (_loc3_[ShinerAnimation.IS_LOOP]) {
        this._isLoop = _loc3_[ShinerAnimation.IS_LOOP];
      }
    }
    this.image_shiner(this._shineMoveSpeed, this._shineIntensity, this._shineWidth, this._addGlowEffect, this._glowColorName, this._glowBlurWidth, this._isLoop);
  }

  play(): void {
    super.play();
    (this.target as DisplayObjectContainer).addChild(this._shineAnimationContainer);
    StageReferance.stage.addEventListener(Event.ENTER_FRAME, $m(this, "onRenderAnimation"));
  }

  stop(): void {
    super.stop();
    if (!this._shineAnimationContainer.parent) {
      return;
    }
    this._shineAnimationContainer.parent.removeChild(this._shineAnimationContainer);
    StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "onRenderAnimation"));
  }

  image_shiner(param1: number, param2: number, param3: number, param4: boolean, param5: string, param6: number, param7: boolean): void {
    param1 = +param1; param2 = +param2; param3 = +param3; param6 = +param6;
    this._shineAnimationContainer = new Sprite();
    this._shineBitmapContainer = new Sprite();
    this._sourceBitmap = EffectUtils.creatMcToBitmap(this.target, 16711680);
    this._shineBitmapContainer.addChild(this._sourceBitmap);
    this._shineAnimationContainer.addChild(this._shineBitmapContainer);
    EffectUtils.imageShiner(this._shineAnimationContainer, param2);
    EffectUtils.imageGlower(this._shineBitmapContainer, 1, param6, 15, param5);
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
    this._colors = [16777215, 16777215, 16777215];
    this._alphas = [0, 100, 0];
    this._percent = [0, 127, 255];
    this._startPosition = -(param1 + param3);
    this._currentPosition = this._startPosition;
    this._endPosition = this._shineAnimationContainer.width + param1 + param3;
    this._shineAnimationContainer.addChild(this._maskShape);
  }

  onRenderAnimation(param1: Event): void {
    this._maskShape.graphics.clear();
    var _loc2_: Matrix = new Matrix();
    _loc2_.createGradientBox(this._shineWidth, this._maskHeight, EffectUtils.toRadian(45), this._currentPosition, 0);
    this._maskShape.graphics.beginGradientFill(GradientType.LINEAR, this._colors, this._alphas, this._percent, _loc2_, SpreadMethod.PAD, InterpolationMethod.LINEAR_RGB);
    this._maskShape.graphics.drawRect(0, 0, this._maskWidth, this._maskHeight);
    this._maskShape.graphics.endFill();
    if (this._endPosition > this._currentPosition) {
      this._currentPosition += this._shineMoveSpeed;
    }
    else {
      this._isFinish = true;
      if (this._isLoop) {
        this._currentPosition = this._startPosition;
      }
      else {
        StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "onRenderAnimation"));
      }
    }
  }

}
$class(ShinerAnimation, "com.pickgliss.effect.ShinerAnimation", {
  fields(this: ShinerAnimation) {
    this._addGlowEffect = true;
    this._alphas ??= null;
    this._colors ??= null;
    this._currentPosition ??= NaN;
    this._endPosition ??= NaN;
    this._isFinish ??= false;
    this._glowBlurWidth = 3;
    this._glowColorName = "blue";
    this._isLoop = true;
    this._maskHeight ??= NaN;
    this._maskShape ??= null;
    this._maskWidth ??= NaN;
    this._percent ??= null;
    this._shineAnimationContainer ??= null;
    this._sourceBitmap ??= null;
    this._shineBitmapContainer ??= null;
    this._shineIntensity = 30;
    this._shineMoveSpeed = 15;
    this._shineWidth = 100;
    this._startPosition ??= NaN;
    this._maskShape = new Shape();
  },
});
