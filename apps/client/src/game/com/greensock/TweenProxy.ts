// Gerado de `com/greensock/TweenProxy.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $statics } from "@ddt/flash/as3";
import { Proxy } from "@ddt/flash/utils/Proxy";
import { Point } from "@ddt/flash/geom/Point";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { Sprite } from "@ddt/flash/display/Sprite";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { Matrix } from "@ddt/flash/geom/Matrix";

export class TweenProxy extends Proxy {
  [$dynamicKey: string]: any;
  declare _target: DisplayObject;
  declare _angle: number;
  declare _scaleX: number;
  declare _scaleY: number;
  declare _proxies: any[];
  declare _localRegistration: Point;
  declare _registration: Point;
  declare _regAt0: boolean;
  declare ignoreSiblingUpdates: boolean;
  declare isTweenProxy: boolean;

  static readonly VERSION: number = 0.94;
  declare static _DEG2RAD: number;
  declare static _RAD2DEG: number;
  declare static _dict: Dictionary;
  static _addedProps: string = " tint tintPercent scale skewX skewY skewX2 skewY2 target registration registrationX registrationY localRegistration localRegistrationX localRegistrationY ";

  constructor(param1: DisplayObject, param2: boolean = false) {
    super();
    $init(this);
    this._target = param1;
    if (TweenProxy._dict.get(this._target) == undefined) {
      TweenProxy._dict.set(this._target, []);
    }
    this._proxies = TweenProxy._dict.get(this._target);
    this._proxies.push(this);
    this._localRegistration = new Point(0, 0);
    this.ignoreSiblingUpdates = param2;
    this.calibrate();
  }

  static create(param1: DisplayObject, param2: boolean = true): TweenProxy {
    if (TweenProxy._dict.get(param1) != null && param2) {
      return TweenProxy._dict.get(param1)[0];
    }
    return new TweenProxy(param1);
  }

  getCenter(): Point {
    var _loc4_: Sprite = null;
    var _loc1_: boolean = false;
    if (this._target.parent == null) {
      _loc1_ = true;
      _loc4_ = new Sprite();
      _loc4_.addChild(this._target);
    }
    var _loc2_: Rectangle = this._target.getBounds(this._target.parent);
    var _loc3_: Point = new Point(_loc2_.x + _loc2_.width / 2, _loc2_.y + _loc2_.height / 2);
    if (_loc1_) {
      this._target.parent.removeChild(this._target);
    }
    return _loc3_;
  }

  get target(): DisplayObject {
    return this._target;
  }

  calibrate(): void {
    this._scaleX = this._target.scaleX;
    this._scaleY = this._target.scaleY;
    this._angle = this._target.rotation * TweenProxy._DEG2RAD;
    this.calibrateRegistration();
  }

  destroy(): void {
    var _loc2_: number = 0;
    var _loc1_: any[] = TweenProxy._dict.get(this._target);
    _loc2_ = _loc1_.length - 1;
    while (_loc2_ > -1) {
      if (_loc1_[_loc2_] == this) {
        _loc1_.splice(_loc2_, 1);
      }
      _loc2_--;
    }
    if (_loc1_.length == 0) {
      TweenProxy._dict.delete(this._target);
    }
    this._target = null;
    this._localRegistration = null;
    this._registration = null;
    this._proxies = null;
  }

  callProperty(param1: any, ...rest: any[]): any {
    return this._target[param1].apply(null, rest);
  }

  getProperty(param1: any): any {
    return this._target[param1];
  }

  setProperty(param1: any, param2: any): void {
    $dset(this._target, param1, param2);
  }

  hasProperty(param1: any): boolean {
    if (this._target.hasOwnProperty(param1)) {
      return true;
    }
    if (TweenProxy._addedProps.indexOf(" " + param1 + " ") != -1) {
      return true;
    }
    return false;
  }

  moveRegX(param1: number): void {
    param1 = +param1;
    this._registration.x += param1;
  }

  moveRegY(param1: number): void {
    param1 = +param1;
    this._registration.y += param1;
  }

  reposition(): void {
    var _loc1_: Point = null;
    _loc1_ = this._target.parent.globalToLocal(this._target.localToGlobal(this._localRegistration));
    this._target.x += this._registration.x - _loc1_.x;
    this._target.y += this._registration.y - _loc1_.y;
  }

  updateSiblingProxies(): void {
    var _loc1_: number = this._proxies.length - 1;
    while (_loc1_ > -1) {
      if (this._proxies[_loc1_] != this) {
        this._proxies[_loc1_].onSiblingUpdate(this._scaleX, this._scaleY, this._angle);
      }
      _loc1_--;
    }
  }

  calibrateLocal(): void {
    this._localRegistration = this._target.globalToLocal(this._target.parent.localToGlobal(this._registration));
    this._regAt0 = this._localRegistration.x == 0 && this._localRegistration.y == 0;
  }

  calibrateRegistration(): void {
    this._registration = this._target.parent.globalToLocal(this._target.localToGlobal(this._localRegistration));
    this._regAt0 = this._localRegistration.x == 0 && this._localRegistration.y == 0;
  }

  onSiblingUpdate(param1: number, param2: number, param3: number): void {
    param1 = +param1; param2 = +param2; param3 = +param3;
    this._scaleX = param1;
    this._scaleY = param2;
    this._angle = param3;
    if (this.ignoreSiblingUpdates) {
      this.calibrateLocal();
    }
    else {
      this.calibrateRegistration();
    }
  }

  get localRegistration(): Point {
    return this._localRegistration;
  }

  set localRegistration(param1: Point) {
    this._localRegistration = param1;
    this.calibrateRegistration();
  }

  get localRegistrationX(): number {
    return this._localRegistration.x;
  }

  set localRegistrationX(param1: number) {
    param1 = +param1;
    this._localRegistration.x = param1;
    this.calibrateRegistration();
  }

  get localRegistrationY(): number {
    return this._localRegistration.y;
  }

  set localRegistrationY(param1: number) {
    param1 = +param1;
    this._localRegistration.y = param1;
    this.calibrateRegistration();
  }

  get registration(): Point {
    return this._registration;
  }

  set registration(param1: Point) {
    this._registration = param1;
    this.calibrateLocal();
  }

  get registrationX(): number {
    return this._registration.x;
  }

  set registrationX(param1: number) {
    param1 = +param1;
    this._registration.x = param1;
    this.calibrateLocal();
  }

  get registrationY(): number {
    return this._registration.y;
  }

  set registrationY(param1: number) {
    param1 = +param1;
    this._registration.y = param1;
    this.calibrateLocal();
  }

  get x(): number {
    return this._registration.x;
  }

  set x(param1: number) {
    param1 = +param1;
    var _loc2_: number = param1 - this._registration.x;
    this._target.x += _loc2_;
    var _loc3_: number = this._proxies.length - 1;
    while (_loc3_ > -1) {
      if (this._proxies[_loc3_] == this || !this._proxies[_loc3_].ignoreSiblingUpdates) {
        this._proxies[_loc3_].moveRegX(_loc2_);
      }
      _loc3_--;
    }
  }

  get y(): number {
    return this._registration.y;
  }

  set y(param1: number) {
    param1 = +param1;
    var _loc2_: number = param1 - this._registration.y;
    this._target.y += _loc2_;
    var _loc3_: number = this._proxies.length - 1;
    while (_loc3_ > -1) {
      if (this._proxies[_loc3_] == this || !this._proxies[_loc3_].ignoreSiblingUpdates) {
        this._proxies[_loc3_].moveRegY(_loc2_);
      }
      _loc3_--;
    }
  }

  get rotation(): number {
    return this._angle * TweenProxy._RAD2DEG;
  }

  set rotation(param1: number) {
    param1 = +param1;
    var _loc2_: number = param1 * TweenProxy._DEG2RAD;
    var _loc3_: Matrix = this._target.transform.matrix;
    _loc3_.rotate(_loc2_ - this._angle);
    this._target.transform.matrix = _loc3_;
    this._angle = _loc2_;
    this.reposition();
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

  get skewX(): number {
    var _loc1_: Matrix = this._target.transform.matrix;
    return (Math.atan2(-_loc1_.c, _loc1_.d) - this._angle) * TweenProxy._RAD2DEG;
  }

  set skewX(param1: number) {
    param1 = +param1;
    var _loc2_: number = param1 * TweenProxy._DEG2RAD;
    var _loc3_: Matrix = this._target.transform.matrix;
    var _loc4_: number = this._scaleY < 0 ? Number(Number(-this._scaleY)) : Number(Number(this._scaleY));
    _loc3_.c = -_loc4_ * Math.sin(_loc2_ + this._angle);
    _loc3_.d = _loc4_ * Math.cos(_loc2_ + this._angle);
    this._target.transform.matrix = _loc3_;
    if (!this._regAt0) {
      this.reposition();
    }
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

  get skewY(): number {
    var _loc1_: Matrix = this._target.transform.matrix;
    return (Math.atan2(_loc1_.b, _loc1_.a) - this._angle) * TweenProxy._RAD2DEG;
  }

  set skewY(param1: number) {
    param1 = +param1;
    var _loc2_: number = param1 * TweenProxy._DEG2RAD;
    var _loc3_: Matrix = this._target.transform.matrix;
    var _loc4_: number = this._scaleX < 0 ? Number(Number(-this._scaleX)) : Number(Number(this._scaleX));
    _loc3_.a = _loc4_ * Math.cos(_loc2_ + this._angle);
    _loc3_.b = _loc4_ * Math.sin(_loc2_ + this._angle);
    this._target.transform.matrix = _loc3_;
    if (!this._regAt0) {
      this.reposition();
    }
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

  get skewX2(): number {
    return this.skewX2Radians * TweenProxy._RAD2DEG;
  }

  set skewX2(param1: number) {
    param1 = +param1;
    this.skewX2Radians = param1 * TweenProxy._DEG2RAD;
  }

  get skewY2(): number {
    return this.skewY2Radians * TweenProxy._RAD2DEG;
  }

  set skewY2(param1: number) {
    param1 = +param1;
    this.skewY2Radians = param1 * TweenProxy._DEG2RAD;
  }

  get skewX2Radians(): number {
    return -Math.atan(this._target.transform.matrix.c);
  }

  set skewX2Radians(param1: number) {
    param1 = +param1;
    var _loc2_: Matrix = this._target.transform.matrix;
    _loc2_.c = Math.tan(-param1);
    this._target.transform.matrix = _loc2_;
    if (!this._regAt0) {
      this.reposition();
    }
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

  get skewY2Radians(): number {
    return Math.atan(this._target.transform.matrix.b);
  }

  set skewY2Radians(param1: number) {
    param1 = +param1;
    var _loc2_: Matrix = this._target.transform.matrix;
    _loc2_.b = Math.tan(param1);
    this._target.transform.matrix = _loc2_;
    if (!this._regAt0) {
      this.reposition();
    }
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

  get scaleX(): number {
    return this._scaleX;
  }

  set scaleX(param1: number) {
    param1 = +param1;
    if (param1 == 0) {
      param1 = 0.0001;
    }
    var _loc2_: Matrix = this._target.transform.matrix;
    _loc2_.rotate(-this._angle);
    _loc2_.scale(param1 / this._scaleX, 1);
    _loc2_.rotate(this._angle);
    this._target.transform.matrix = _loc2_;
    this._scaleX = param1;
    this.reposition();
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

  get scaleY(): number {
    return this._scaleY;
  }

  set scaleY(param1: number) {
    param1 = +param1;
    if (param1 == 0) {
      param1 = 0.0001;
    }
    var _loc2_: Matrix = this._target.transform.matrix;
    _loc2_.rotate(-this._angle);
    _loc2_.scale(1, param1 / this._scaleY);
    _loc2_.rotate(this._angle);
    this._target.transform.matrix = _loc2_;
    this._scaleY = param1;
    this.reposition();
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

  get scale(): number {
    return (this._scaleX + this._scaleY) / 2;
  }

  set scale(param1: number) {
    param1 = +param1;
    if (param1 == 0) {
      param1 = 0.0001;
    }
    var _loc2_: Matrix = this._target.transform.matrix;
    _loc2_.rotate(-this._angle);
    _loc2_.scale(param1 / this._scaleX, param1 / this._scaleY);
    _loc2_.rotate(this._angle);
    this._target.transform.matrix = _loc2_;
    this._scaleX = this._scaleY = param1;
    this.reposition();
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

  get alpha(): number {
    return this._target.alpha;
  }

  set alpha(param1: number) {
    param1 = +param1;
    this._target.alpha = param1;
  }

  get width(): number {
    return this._target.width;
  }

  set width(param1: number) {
    param1 = +param1;
    this._target.width = param1;
    if (!this._regAt0) {
      this.reposition();
    }
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

  get height(): number {
    return this._target.height;
  }

  set height(param1: number) {
    param1 = +param1;
    this._target.height = param1;
    if (!this._regAt0) {
      this.reposition();
    }
    if (this._proxies.length > 1) {
      this.updateSiblingProxies();
    }
  }

}
$class(TweenProxy, "com.greensock.TweenProxy", {
  fields(this: TweenProxy) {
    this._target ??= null;
    this._angle ??= NaN;
    this._scaleX ??= NaN;
    this._scaleY ??= NaN;
    this._proxies ??= null;
    this._localRegistration ??= null;
    this._registration ??= null;
    this._regAt0 ??= false;
    this.ignoreSiblingUpdates = false;
    this.isTweenProxy = true;
  },
  dynamic: true,
  describe: "v:ignoreSiblingUpdates:Boolean;v:isTweenProxy:Boolean;a:target:flash.display::DisplayObject:readonly;a:localRegistration:flash.geom::Point:readwrite;a:localRegistrationX:Number:readwrite;a:localRegistrationY:Number:readwrite;a:registration:flash.geom::Point:readwrite;a:registrationX:Number:readwrite;a:registrationY:Number:readwrite;a:x:Number:readwrite;a:y:Number:readwrite;a:rotation:Number:readwrite;a:skewX:Number:readwrite;a:skewY:Number:readwrite;a:skewX2:Number:readwrite;a:skewY2:Number:readwrite;a:skewX2Radians:Number:readwrite;a:skewY2Radians:Number:readwrite;a:scaleX:Number:readwrite;a:scaleY:Number:readwrite;a:scale:Number:readwrite;a:alpha:Number:readwrite;a:width:Number:readwrite;a:height:Number:readwrite",
});
$statics(TweenProxy, ["_DEG2RAD","_RAD2DEG","_dict"], () => {
  TweenProxy._DEG2RAD = Math.PI / 180;
  TweenProxy._RAD2DEG = 180 / Math.PI;
  TweenProxy._dict = new Dictionary(false);
});
