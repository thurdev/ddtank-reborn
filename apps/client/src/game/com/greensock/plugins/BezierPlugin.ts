// Gerado de `com/greensock/plugins/BezierPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $in, $is, $keys, $statics, $typeof, int } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import type { TweenLite } from "../TweenLite";

export class BezierPlugin extends TweenPlugin {
  declare _target: any;
  declare _orientData: any[];
  declare _orient: boolean;
  declare _future: any;
  declare _beziers: any;

  static readonly API: number = 1;
  declare static _RAD2DEG: number;

  constructor() {
    super();
    this.propName = "bezier";
    this.overwriteProps = [];
  }

  static parseBeziers(param1: any, param2: boolean = false): any {
    var _loc3_: number = 0;
    var _loc4_: any[] = null;
    var _loc5_: any = null;
    var _loc6_: any = null;
    var _loc7_: any = {};
    if (param2) {
      for (_loc6_ of $keys(param1)) {
        _loc4_ = param1[_loc6_];
        $dset(_loc7_, _loc6_, _loc5_ = []);
        if (_loc4_.length > 2) {
          $dset(_loc5_, _loc5_.length, [_loc4_[0], _loc4_[1] - (_loc4_[2] - _loc4_[0]) / 4, _loc4_[1]]);
          _loc3_ = 1;
          while (_loc3_ < _loc4_.length - 1) {
            $dset(_loc5_, _loc5_.length, [_loc4_[_loc3_], _loc4_[_loc3_] + (_loc4_[_loc3_] - _loc5_[_loc3_ - 1][1]), _loc4_[_loc3_ + 1]]);
            _loc3_ += 1;
          }
        }
        else {
          $dset(_loc5_, _loc5_.length, [_loc4_[0], (_loc4_[0] + _loc4_[1]) / 2, _loc4_[1]]);
        }
      }
    }
    else {
      for (_loc6_ of $keys(param1)) {
        _loc4_ = param1[_loc6_];
        $dset(_loc7_, _loc6_, _loc5_ = []);
        if (_loc4_.length > 3) {
          $dset(_loc5_, _loc5_.length, [_loc4_[0], _loc4_[1], (_loc4_[1] + _loc4_[2]) / 2]);
          _loc3_ = 2;
          while (_loc3_ < _loc4_.length - 2) {
            $dset(_loc5_, _loc5_.length, [_loc5_[_loc3_ - 2][2], _loc4_[_loc3_], (_loc4_[_loc3_] + _loc4_[_loc3_ + 1]) / 2]);
            _loc3_ += 1;
          }
          $dset(_loc5_, _loc5_.length, [_loc5_[_loc5_.length - 1][2], _loc4_[_loc4_.length - 2], _loc4_[_loc4_.length - 1]]);
        }
        else if (_loc4_.length == 3) {
          $dset(_loc5_, _loc5_.length, [_loc4_[0], _loc4_[1], _loc4_[2]]);
        }
        else if (_loc4_.length == 2) {
          $dset(_loc5_, _loc5_.length, [_loc4_[0], (_loc4_[0] + _loc4_[1]) / 2, _loc4_[1]]);
        }
      }
    }
    return _loc7_;
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    if (!($is(param2, "Array"))) {
      return false;
    }
    this.init(param3, $as(param2, "Array"), false);
    return true;
  }

  init(param1: TweenLite, param2: any[], param3: boolean): void {
    var _loc6_: number = 0;
    var _loc7_: any = null;
    var _loc8_: any = null;
    this._target = param1.target;
    var _loc4_: any = param1.vars.isTV == true ? param1.vars.exposedVars : param1.vars;
    if (_loc4_.orientToBezier == true) {
      this._orientData = [["x", "y", "rotation", 0, 0.01]];
      this._orient = true;
    }
    else if ($is(_loc4_.orientToBezier, "Array")) {
      this._orientData = _loc4_.orientToBezier;
      this._orient = true;
    }
    var _loc5_: any = {};
    _loc6_ = 0;
    while (_loc6_ < param2.length) {
      for (_loc7_ of $keys(param2[_loc6_])) {
        if (_loc5_[_loc7_] == undefined) {
          $dset(_loc5_, _loc7_, [param1.target[_loc7_]]);
        }
        if ($typeof(param2[_loc6_][_loc7_]) == "number") {
          _loc5_[_loc7_].push(param2[_loc6_][_loc7_]);
        }
        else {
          _loc5_[_loc7_].push(param1.target[_loc7_] + Number(param2[_loc6_][_loc7_]));
        }
      }
      _loc6_ += 1;
    }
    for (this.overwriteProps[this.overwriteProps.length] of $keys(_loc5_)) {
      if (_loc4_[_loc7_] != undefined) {
        if ($typeof(_loc4_[_loc7_]) == "number") {
          _loc5_[_loc7_].push(_loc4_[_loc7_]);
        }
        else {
          _loc5_[_loc7_].push(param1.target[_loc7_] + Number(_loc4_[_loc7_]));
        }
        _loc8_ = {};
        $dset(_loc8_, _loc7_, true);
        param1.killVars(_loc8_, false);
        delete _loc4_[_loc7_];
      }
    }
    this._beziers = BezierPlugin.parseBeziers(_loc5_, param3);
  }

  killProps(param1: any): void {
    var _loc2_: any = null;
    for (_loc2_ of $keys(this._beziers)) {
      if ($in(_loc2_, param1)) {
        delete this._beziers[_loc2_];
      }
    }
    super.killProps(param1);
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    var _loc2_: number = 0;
    var _loc3_: any = null;
    var _loc4_: any = null;
    var _loc5_: number = NaN;
    var _loc6_: number = 0;
    var _loc7_: number = NaN;
    var _loc8_: any = null;
    var _loc9_: number = NaN;
    var _loc10_: number = NaN;
    var _loc11_: any[] = null;
    var _loc12_: number = NaN;
    var _loc13_: any = null;
    var _loc14_: boolean = false;
    this._changeFactor = param1;
    if (param1 == 1) {
      for (_loc3_ of $keys(this._beziers)) {
        _loc2_ = int(this._beziers[_loc3_].length - 1);
        $dset(this._target, _loc3_, this._beziers[_loc3_][_loc2_][2]);
      }
    }
    else {
      for (_loc3_ of $keys(this._beziers)) {
        _loc6_ = int(this._beziers[_loc3_].length);
        if (param1 < 0) {
          _loc2_ = 0;
        }
        else if (param1 >= 1) {
          _loc2_ = _loc6_ - 1;
        }
        else {
          _loc2_ = _loc6_ * param1 >> 0;
        }
        _loc5_ = (param1 - _loc2_ * (1 / _loc6_)) * _loc6_;
        _loc4_ = this._beziers[_loc3_][_loc2_];
        if (this.round) {
          _loc7_ = Number(_loc4_[0] + _loc5_ * (2 * (1 - _loc5_) * (_loc4_[1] - _loc4_[0]) + _loc5_ * (_loc4_[2] - _loc4_[0])));
          if (_loc7_ > 0) {
            $dset(this._target, _loc3_, _loc7_ + 0.5 >> 0);
          }
          else {
            $dset(this._target, _loc3_, _loc7_ - 0.5 >> 0);
          }
        }
        else {
          $dset(this._target, _loc3_, _loc4_[0] + _loc5_ * (2 * (1 - _loc5_) * (_loc4_[1] - _loc4_[0]) + _loc5_ * (_loc4_[2] - _loc4_[0])));
        }
      }
    }
    if (this._orient) {
      _loc2_ = this._orientData.length;
      _loc8_ = {};
      while (_loc2_--) {
        _loc11_ = this._orientData[_loc2_];
        $dset(_loc8_, _loc11_[0], this._target[_loc11_[0]]);
        $dset(_loc8_, _loc11_[1], this._target[_loc11_[1]]);
      }
      _loc13_ = this._target;
      _loc14_ = this.round;
      this._target = this._future;
      this.round = false;
      this._orient = false;
      _loc2_ = this._orientData.length;
      while (_loc2_--) {
        _loc11_ = this._orientData[_loc2_];
        this.changeFactor = Number(param1 + (_loc11_[4] || 0.01));
        _loc12_ = Number(Number(_loc11_[3])) || Number(Number(0));
        _loc9_ = this._future[_loc11_[0]] - _loc8_[_loc11_[0]];
        _loc10_ = this._future[_loc11_[1]] - _loc8_[_loc11_[1]];
        $dset(_loc13_, _loc11_[2], Math.atan2(_loc10_, _loc9_) * BezierPlugin._RAD2DEG + _loc12_);
      }
      this._target = _loc13_;
      this.round = _loc14_;
      this._orient = true;
    }
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(BezierPlugin, "com.greensock.plugins.BezierPlugin", {
  fields(this: BezierPlugin) {
    this._target ??= null;
    this._orientData ??= null;
    this._orient ??= false;
    this._future ??= null;
    this._beziers ??= null;
    this._future = {};
  },
  describe: "a:changeFactor:Number:writeonly",
});
$statics(BezierPlugin, ["_RAD2DEG"], () => {
  BezierPlugin._RAD2DEG = 180 / Math.PI;
});
