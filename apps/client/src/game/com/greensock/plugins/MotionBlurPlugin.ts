// Gerado de `com/greensock/plugins/MotionBlurPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $in, $is, $m, $statics, $typeof, int } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BlurFilter } from "@ddt/flash/filters/BlurFilter";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import { Point } from "@ddt/flash/geom/Point";
import { ColorTransform } from "@ddt/flash/geom/ColorTransform";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import type { TweenLite } from "../TweenLite";

export class MotionBlurPlugin extends TweenPlugin {
  declare _target: DisplayObject;
  declare _time: number;
  declare _xCurrent: number;
  declare _yCurrent: number;
  declare _bd: BitmapData;
  declare _bitmap: Bitmap;
  declare _strength: number;
  declare _tween: TweenLite;
  declare _blur: BlurFilter;
  declare _matrix: Matrix;
  declare _sprite: Sprite;
  declare _rect: Rectangle;
  declare _angle: number;
  declare _alpha: number;
  declare _xRef: number;
  declare _yRef: number;
  declare _mask: DisplayObject;
  declare _parentMask: DisplayObject;
  declare _padding: number;
  declare _bdCache: BitmapData;
  declare _rectCache: Rectangle;
  declare _cos: number;
  declare _sin: number;
  declare _smoothing: boolean;
  declare _xOffset: number;
  declare _yOffset: number;
  declare _cached: boolean;
  declare _fastMode: boolean;

  static readonly API: number = 1;
  declare static _DEG2RAD: number;
  declare static _RAD2DEG: number;
  declare static _point: Point;
  declare static _ct: ColorTransform;
  static readonly _blankArray: any[] = [];
  static _classInitted: boolean = false;
  static _isFlex: boolean = false;

  constructor() {
    super();
    this.propName = "motionBlur";
    this.overwriteProps = ["motionBlur"];
    this.onComplete = $m(this, "disable");
    this.onDisable = $m(this, "onTweenDisable");
    this.priority = -2;
    this.activeDisable = true;
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    var x: number = NaN;
    var y: number = NaN;
    var target: any = param1;
    var value: any = param2;
    var tween: TweenLite = param3;
    if (!($is(target, DisplayObject))) {
      throw new Error("motionBlur tweens only work for DisplayObjects.");
    }
    if (value == false) {
      this._strength = 0;
    }
    else if ($typeof(value) == "object") {
      this._strength = (value.strength || 1) * 0.05;
      this._blur.quality = int(int(int(value.quality))) || int(int(2));
      this._fastMode = Boolean(value.fastMode == true);
    }
    if (!MotionBlurPlugin._classInitted) {
      try {
        MotionBlurPlugin._isFlex = Boolean(getDefinitionByName("mx.managers.SystemManager"));
      } catch (e: any) {
        MotionBlurPlugin._isFlex = false;
      }
      MotionBlurPlugin._classInitted = true;
    }
    this._target = $as(target, DisplayObject);
    this._tween = tween;
    this._time = 0;
    this._padding = $in("padding", value) ? int(int(int(value.padding))) : int(int(10));
    this._smoothing = Boolean(this._blur.quality > 1);
    this._xCurrent = this._xRef = this._target.x;
    this._yCurrent = this._yRef = this._target.y;
    this._alpha = this._target.alpha;
    if ($in("x", this._tween.propTweenLookup) && $in("y", this._tween.propTweenLookup) && !this._tween.propTweenLookup.x.isPlugin && !this._tween.propTweenLookup.y.isPlugin) {
      this._angle = Math.PI - Math.atan2(this._tween.propTweenLookup.y.change, this._tween.propTweenLookup.x.change);
    }
    else if (this._tween.vars.x != null || this._tween.vars.y != null) {
      x = Number(Number(this._tween.vars.x)) || Number(Number(this._target.x));
      y = Number(Number(this._tween.vars.y)) || Number(Number(this._target.y));
      this._angle = Math.PI - Math.atan2(y - this._target.y, x - this._target.x);
    }
    else {
      this._angle = 0;
    }
    this._cos = Math.cos(this._angle);
    this._sin = Math.sin(this._angle);
    this._bd = new BitmapData(this._target.width + this._padding * 2, this._target.height + this._padding * 2, true, 16777215);
    this._bdCache = this._bd.clone();
    this._bitmap = new Bitmap(this._bd);
    this._bitmap.smoothing = this._smoothing;
    this._sprite = !!MotionBlurPlugin._isFlex ? new (getDefinitionByName("mx.core.UIComponent"))() : new Sprite();
    this._sprite.mouseEnabled = this._sprite.mouseChildren = false;
    this._sprite.addChild(this._bitmap);
    this._rectCache = new Rectangle(0, 0, this._bd.width, this._bd.height);
    this._rect = this._rectCache.clone();
    if (this._target.mask) {
      this._mask = this._target.mask;
    }
    if (this._target.parent && this._target.parent.mask) {
      this._parentMask = this._target.parent.mask;
    }
    return true;
  }

  disable(): void {
    if (this._strength != 0) {
      this._target.alpha = this._alpha;
    }
    if (this._sprite.parent) {
      if (MotionBlurPlugin._isFlex && this._sprite.parent.hasOwnProperty("removeElement")) {
        ($as(this._sprite.parent, "Object")).removeElement(this._sprite);
      }
      else {
        this._sprite.parent.removeChild(this._sprite);
      }
    }
    if (this._mask) {
      this._target.mask = this._mask;
    }
  }

  onTweenDisable(): void {
    if (this._tween.cachedTime != this._tween.cachedDuration && this._tween.cachedTime != 0) {
      this.disable();
    }
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    var _loc10_: any[] = null;
    var _loc7_: number = NaN;
    var _loc8_: number = NaN;
    var _loc9_: number = NaN;
    _loc10_ = null;
    var _loc11_: boolean = false;
    var _loc12_: Rectangle = null;
    var _loc2_: number = this._tween.cachedTime - this._time;
    if (_loc2_ < 0) {
      _loc2_ = -_loc2_;
    }
    if (_loc2_ < 1e-7) {
      return;
    }
    var _loc3_: number = this._target.x - this._xCurrent;
    var _loc4_: number = this._target.y - this._yCurrent;
    var _loc5_: number = this._target.x - this._xRef;
    var _loc6_: number = this._target.y - this._yRef;
    this._changeFactor = param1;
    if (_loc5_ > 2 || _loc6_ > 2 || _loc5_ < -2 || _loc6_ < -2) {
      this._angle = Math.PI - Math.atan2(_loc6_, _loc5_);
      this._cos = Math.cos(this._angle);
      this._sin = Math.sin(this._angle);
      this._xRef = this._target.x;
      this._yRef = this._target.y;
    }
    this._blur.blurX = Math.sqrt(_loc3_ * _loc3_ + _loc4_ * _loc4_) * this._strength / _loc2_;
    this._xCurrent = this._target.x;
    this._yCurrent = this._target.y;
    this._time = this._tween.cachedTime;
    if (param1 == 0 || this._target.parent == null) {
      this.disable();
      return;
    }
    if (this._sprite.parent != this._target.parent && this._target.parent) {
      if (MotionBlurPlugin._isFlex && this._target.parent.hasOwnProperty("addElement")) {
        ($as(this._target.parent, "Object")).addElementAt(this._sprite, ($as(this._target.parent, "Object")).getElementIndex(this._target));
      }
      else {
        this._target.parent.addChildAt(this._sprite, this._target.parent.getChildIndex(this._target));
      }
      if (this._mask) {
        this._sprite.mask = this._mask;
      }
    }
    if (!this._fastMode || !this._cached) {
      _loc10_ = this._target.parent.filters;
      if (_loc10_.length != 0) {
        this._target.parent.filters = MotionBlurPlugin._blankArray;
      }
      this._target.x = this._target.y = 20000;
      _loc11_ = this._target.visible;
      this._target.visible = true;
      _loc12_ = this._target.getBounds(this._target.parent);
      if (_loc12_.width + this._blur.blurX * 2 > 2870) {
        this._blur.blurX = _loc12_.width >= 2870 ? Number(Number(0)) : Number(Number((2870 - _loc12_.width) * 0.5));
      }
      this._xOffset = 20000 - _loc12_.x + this._padding;
      this._yOffset = 20000 - _loc12_.y + this._padding;
      _loc12_.width += this._padding * 2;
      _loc12_.height += this._padding * 2;
      if (_loc12_.height > this._bdCache.height || _loc12_.width > this._bdCache.width) {
        this._bdCache = new BitmapData(_loc12_.width, _loc12_.height, true, 16777215);
        this._rectCache = new Rectangle(0, 0, this._bdCache.width, this._bdCache.height);
      }
      this._matrix.tx = this._padding - _loc12_.x;
      this._matrix.ty = this._padding - _loc12_.y;
      this._matrix.a = this._matrix.d = 1;
      this._matrix.b = this._matrix.c = 0;
      _loc12_.x = _loc12_.y = 0;
      if (this._target.alpha == 0.00390625) {
        this._target.alpha = this._alpha;
      }
      else {
        this._alpha = this._target.alpha;
      }
      if (this._parentMask) {
        this._target.parent.mask = null;
      }
      this._bdCache.fillRect(this._rectCache, 16777215);
      this._bdCache.draw(this._target.parent, this._matrix, MotionBlurPlugin._ct, "normal", _loc12_, this._smoothing);
      if (this._parentMask) {
        this._target.parent.mask = this._parentMask;
      }
      this._target.visible = _loc11_;
      this._target.x = this._xCurrent;
      this._target.y = this._yCurrent;
      if (_loc10_.length != 0) {
        this._target.parent.filters = _loc10_;
      }
      this._cached = true;
    }
    else if (this._target.alpha != 0.00390625) {
      this._alpha = this._target.alpha;
    }
    this._target.alpha = 0.00390625;
    this._matrix.tx = this._matrix.ty = 0;
    this._matrix.a = this._cos;
    this._matrix.b = this._sin;
    this._matrix.c = -this._sin;
    this._matrix.d = this._cos;
    if ((_loc7_ = this._matrix.a * this._bdCache.width) < 0) {
      this._matrix.tx = -_loc7_;
      _loc7_ = -_loc7_;
    }
    if ((_loc9_ = this._matrix.c * this._bdCache.height) < 0) {
      this._matrix.tx -= _loc9_;
      _loc7_ -= _loc9_;
    }
    else {
      _loc7_ += _loc9_;
    }
    if ((_loc8_ = this._matrix.d * this._bdCache.height) < 0) {
      this._matrix.ty = -_loc8_;
      _loc8_ = -_loc8_;
    }
    if ((_loc9_ = this._matrix.b * this._bdCache.width) < 0) {
      this._matrix.ty -= _loc9_;
      _loc8_ -= _loc9_;
    }
    else {
      _loc8_ += _loc9_;
    }
    _loc7_ += this._blur.blurX * 2;
    this._matrix.tx += this._blur.blurX;
    if (_loc7_ > this._bd.width || _loc8_ > this._bd.height) {
      this._bd = this._bitmap.bitmapData = new BitmapData(_loc7_, _loc8_, true, 16777215);
      this._rect = new Rectangle(0, 0, this._bd.width, this._bd.height);
      this._bitmap.smoothing = this._smoothing;
    }
    this._bd.fillRect(this._rect, 16777215);
    this._bd.draw(this._bdCache, this._matrix, MotionBlurPlugin._ct, "normal", this._rect, this._smoothing);
    this._bd.applyFilter(this._bd, this._rect, MotionBlurPlugin._point, this._blur);
    this._bitmap.x = 0 - (this._matrix.a * this._xOffset + this._matrix.c * this._yOffset + this._matrix.tx);
    this._bitmap.y = 0 - (this._matrix.d * this._yOffset + this._matrix.b * this._xOffset + this._matrix.ty);
    this._matrix.b = -this._sin;
    this._matrix.c = this._sin;
    this._matrix.tx = this._xCurrent;
    this._matrix.ty = this._yCurrent;
    this._sprite.transform.matrix = this._matrix;
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(MotionBlurPlugin, "com.greensock.plugins.MotionBlurPlugin", {
  fields(this: MotionBlurPlugin) {
    this._target ??= null;
    this._time ??= NaN;
    this._xCurrent ??= NaN;
    this._yCurrent ??= NaN;
    this._bd ??= null;
    this._bitmap ??= null;
    this._strength = 0.05;
    this._tween ??= null;
    this._blur ??= null;
    this._matrix ??= null;
    this._sprite ??= null;
    this._rect ??= null;
    this._angle ??= NaN;
    this._alpha ??= NaN;
    this._xRef ??= NaN;
    this._yRef ??= NaN;
    this._mask ??= null;
    this._parentMask ??= null;
    this._padding ??= 0;
    this._bdCache ??= null;
    this._rectCache ??= null;
    this._cos ??= NaN;
    this._sin ??= NaN;
    this._smoothing ??= false;
    this._xOffset ??= NaN;
    this._yOffset ??= NaN;
    this._cached ??= false;
    this._fastMode ??= false;
    this._blur = new BlurFilter(0, 0, 2);
    this._matrix = new Matrix();
  },
  describe: "a:changeFactor:Number:writeonly",
});
$statics(MotionBlurPlugin, ["_DEG2RAD","_RAD2DEG","_point","_ct"], () => {
  MotionBlurPlugin._DEG2RAD = Math.PI / 180;
  MotionBlurPlugin._RAD2DEG = 180 / Math.PI;
  MotionBlurPlugin._point = new Point(0, 0);
  MotionBlurPlugin._ct = new ColorTransform();
});
