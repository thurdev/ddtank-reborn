// Gerado de `com/greensock/OverwriteManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { TweenLite } from "./TweenLite";
import type { TweenCore } from "./core/TweenCore";
import type { SimpleTimeline } from "./core/SimpleTimeline";

export class OverwriteManager {
  static readonly version: number = 6.1;
  static readonly NONE: number = 0;
  static readonly ALL_IMMEDIATE: number = 1;
  static readonly AUTO: number = 2;
  static readonly CONCURRENT: number = 3;
  static readonly ALL_ONSTART: number = 4;
  static readonly PREEXISTING: number = 5;
  static mode: number = 0;
  static enabled: boolean = false;

  constructor() {
    $init(this);
  }

  static init(param1: number = 2): number {
    param1 |= 0;
    if (TweenLite.version < 11.6) {
      throw new Error("Warning: Your TweenLite class needs to be updated to work with OverwriteManager (or you may need to clear your ASO files). Please download and install the latest version from http://www.tweenlite.com.");
    }
    TweenLite.overwriteManager = OverwriteManager;
    OverwriteManager.mode = param1;
    OverwriteManager.enabled = true;
    return OverwriteManager.mode;
  }

  static manageOverwrites(param1: TweenLite, param2: any, param3: any[], param4: number): boolean {
    param4 |= 0;
    var _loc5_: number = 0;
    var _loc6_: boolean = false;
    var _loc7_: TweenLite = null;
    var _loc13_: number = 0;
    var _loc14_: number = NaN;
    var _loc15_: number = NaN;
    var _loc16_: TweenCore = null;
    var _loc17_: number = NaN;
    var _loc18_: SimpleTimeline = null;
    if (param4 >= 4) {
      _loc13_ = param3.length;
      _loc5_ = 0;
      while (_loc5_ < _loc13_) {
        _loc7_ = param3[_loc5_];
        if (_loc7_ != param1) {
          if (_loc7_.setEnabled(false, false)) {
            _loc6_ = true;
          }
        }
        else if (param4 == 5) {
          break;
        }
        _loc5_++;
      }
      return _loc6_;
    }
    var _loc8_: number = param1.cachedStartTime + 1e-10;
    var _loc9_: any[] = [];
    var _loc10_: any[] = [];
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    _loc5_ = param3.length;
    while (--_loc5_ > -1) {
      _loc7_ = param3[_loc5_];
      if (!(_loc7_ == param1 || _loc7_.gc || !_loc7_.initted && _loc8_ - _loc7_.cachedStartTime <= 2e-10)) {
        if (_loc7_.timeline != param1.timeline) {
          if (!OverwriteManager.getGlobalPaused(_loc7_)) {
            var _loc19_: any = _loc11_++;
            _loc10_[_loc19_] = _loc7_;
          }
        }
        else if (_loc7_.cachedStartTime <= _loc8_ && _loc7_.cachedStartTime + _loc7_.totalDuration + 1e-10 > _loc8_ && !_loc7_.cachedPaused && !(param1.cachedDuration == 0 && _loc8_ - _loc7_.cachedStartTime <= 2e-10)) {
          _loc19_ = _loc12_++;
          _loc9_[_loc19_] = _loc7_;
        }
      }
    }
    if (_loc11_ != 0) {
      _loc14_ = param1.cachedTimeScale;
      _loc15_ = _loc8_;
      _loc18_ = param1.timeline;
      while (_loc18_) {
        _loc14_ *= _loc18_.cachedTimeScale;
        _loc15_ += _loc18_.cachedStartTime;
        _loc18_ = _loc18_.timeline;
      }
      _loc8_ = _loc14_ * _loc15_;
      _loc5_ = _loc11_;
      while (--_loc5_ > -1) {
        _loc16_ = _loc10_[_loc5_];
        _loc14_ = _loc16_.cachedTimeScale;
        _loc15_ = _loc16_.cachedStartTime;
        _loc18_ = _loc16_.timeline;
        while (_loc18_) {
          _loc14_ *= _loc18_.cachedTimeScale;
          _loc15_ += _loc18_.cachedStartTime;
          _loc18_ = _loc18_.timeline;
        }
        _loc17_ = _loc14_ * _loc15_;
        if (_loc17_ <= _loc8_ && (_loc17_ + _loc16_.totalDuration * _loc14_ + 1e-10 > _loc8_ || _loc16_.cachedDuration == 0)) {
          _loc19_ = _loc12_++;
          _loc9_[_loc19_] = _loc16_;
        }
      }
    }
    if (_loc12_ == 0) {
      return _loc6_;
    }
    _loc5_ = _loc12_;
    if (param4 == 2) {
      while (--_loc5_ > -1) {
        _loc7_ = _loc9_[_loc5_];
        if (_loc7_.killVars(param2)) {
          _loc6_ = true;
        }
        if (_loc7_.cachedPT1 == null && _loc7_.initted) {
          _loc7_.setEnabled(false, false);
        }
      }
    }
    else {
      while (--_loc5_ > -1) {
        if ((_loc9_[_loc5_] as TweenLite).setEnabled(false, false)) {
          _loc6_ = true;
        }
      }
    }
    return _loc6_;
  }

  static getGlobalPaused(param1: TweenCore): boolean {
    var _loc2_: boolean = false;
    while (param1) {
      if (param1.cachedPaused) {
        _loc2_ = true;
        break;
      }
      param1 = param1.timeline;
    }
    return _loc2_;
  }

}
$class(OverwriteManager, "com.greensock.OverwriteManager");
