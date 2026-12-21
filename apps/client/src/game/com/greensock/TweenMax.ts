// Gerado de `com/greensock/TweenMax.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $in, $is, $keys, $m, $statics, int, uint } from "@ddt/flash/as3";
import { TweenLite } from "./TweenLite";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { TweenEvent } from "./events/TweenEvent";
import { TweenCore } from "./core/TweenCore";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { getTimer } from "@ddt/flash/utils/functions";
import { OverwriteManager } from "./OverwriteManager";
import { TweenPlugin } from "./plugins/TweenPlugin";
import { AutoAlphaPlugin } from "./plugins/AutoAlphaPlugin";
import { EndArrayPlugin } from "./plugins/EndArrayPlugin";
import { FramePlugin } from "./plugins/FramePlugin";
import { RemoveTintPlugin } from "./plugins/RemoveTintPlugin";
import { TintPlugin } from "./plugins/TintPlugin";
import { VisiblePlugin } from "./plugins/VisiblePlugin";
import { VolumePlugin } from "./plugins/VolumePlugin";
import { BevelFilterPlugin } from "./plugins/BevelFilterPlugin";
import { BezierPlugin } from "./plugins/BezierPlugin";
import { BezierThroughPlugin } from "./plugins/BezierThroughPlugin";
import { BlurFilterPlugin } from "./plugins/BlurFilterPlugin";
import { ColorMatrixFilterPlugin } from "./plugins/ColorMatrixFilterPlugin";
import { ColorTransformPlugin } from "./plugins/ColorTransformPlugin";
import { DropShadowFilterPlugin } from "./plugins/DropShadowFilterPlugin";
import { FrameLabelPlugin } from "./plugins/FrameLabelPlugin";
import { GlowFilterPlugin } from "./plugins/GlowFilterPlugin";
import { HexColorsPlugin } from "./plugins/HexColorsPlugin";
import { RoundPropsPlugin } from "./plugins/RoundPropsPlugin";
import { ShortRotationPlugin } from "./plugins/ShortRotationPlugin";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { SimpleTimeline } from "./core/SimpleTimeline";
import type { PropTween } from "./core/PropTween";
import type { Event } from "@ddt/flash/events/Event";

export class TweenMax extends TweenLite {
  declare _dispatcher: EventDispatcher;
  declare _hasUpdateListener: boolean;
  declare _repeat: number;
  declare _repeatDelay: number;
  declare _cyclesComplete: number;
  declare _easePower: number;
  declare _easeType: number;
  declare yoyo: boolean;

  static readonly version: number = 11.64;
  declare static _overwriteMode: number;
  declare static killTweensOf: typeof TweenLite.killTweensOf;
  declare static killDelayedCallsTo: typeof TweenLite.killDelayedCallsTo;

  constructor(param1: any, param2: number, param3: any) {
    param2 = +param2;
    super(param1, param2, param3);
    if (TweenLite.version < 11.2) {
      throw new Error("TweenMax error! Please update your TweenLite class or try deleting your ASO files. TweenMax requires a more recent version. Download updates at http://www.TweenMax.com.");
    }
    this.yoyo = Boolean(this.vars.yoyo);
    this._repeat = uint(this.vars.repeat);
    this._repeatDelay = !!Boolean(this.vars.repeatDelay) ? Number(Number(Number(this.vars.repeatDelay))) : Number(Number(0));
    this.cacheIsDirty = true;
    if (this.vars.onCompleteListener || this.vars.onInitListener || this.vars.onUpdateListener || this.vars.onStartListener || this.vars.onRepeatListener || this.vars.onReverseCompleteListener) {
      this.initDispatcher();
      if (param2 == 0 && this._delay == 0) {
        this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.UPDATE));
        this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.COMPLETE));
      }
    }
    if (this.vars.timeScale && !($is(this.target, TweenCore))) {
      this.cachedTimeScale = Number(this.vars.timeScale);
    }
  }

  static to(param1: any, param2: number, param3: any): TweenMax {
    param2 = +param2;
    return new TweenMax(param1, param2, param3);
  }

  static from(param1: any, param2: number, param3: any): TweenMax {
    param2 = +param2;
    param3.runBackwards = true;
    if (!($in("immediateRender", param3))) {
      param3.immediateRender = true;
    }
    return new TweenMax(param1, param2, param3);
  }

  static fromTo(param1: any, param2: number, param3: any, param4: any): TweenMax {
    param2 = +param2;
    param4.startAt = param3;
    if (param3.immediateRender) {
      param4.immediateRender = true;
    }
    return new TweenMax(param1, param2, param4);
  }

  static allTo(param1: any[], param2: number, param3: any, param4: number = 0, param5: Function = null, param6: any[] = null): any[] {
    param2 = +param2; param4 = +param4;
    var onCompleteProxy: Function = null;
    var onCompleteParamsProxy: any[] = null;
    var onCompleteAll: Function = null;
    var onCompleteAllParams: any[] = null;
    var i: number = 0;
    var varsDup: any = null;
    var p: string = null;
    onCompleteProxy = null;
    onCompleteParamsProxy = null;
    var targets: any[] = param1;
    var duration: number = param2;
    var vars: any = param3;
    var stagger: number = param4;
    onCompleteAll = param5;
    onCompleteAllParams = param6;
    var l: number = targets.length;
    var a: any[] = [];
    var curDelay: number = $in("delay", vars) ? Number(Number(Number(vars.delay))) : Number(Number(0));
    onCompleteProxy = vars.onComplete;
    onCompleteParamsProxy = vars.onCompleteParams;
    var lastIndex: number = l - 1;
    i = 0;
    while (i < l) {
      varsDup = {};
      for (p of $keys(vars)) {
        $dset(varsDup, p, vars[p]);
      }
      varsDup.delay = curDelay;
      if (i == lastIndex && onCompleteAll != null) {
        varsDup.onComplete = (): void => {
          if (onCompleteProxy != null) {
            onCompleteProxy.apply(null, onCompleteParamsProxy);
          }
          onCompleteAll.apply(null, onCompleteAllParams);
        };
      }
      a[i] = new TweenMax(targets[i], duration, varsDup);
      curDelay += stagger;
      i += 1;
    }
    return a;
  }

  static allFrom(param1: any[], param2: number, param3: any, param4: number = 0, param5: Function = null, param6: any[] = null): any[] {
    param2 = +param2; param4 = +param4;
    param3.runBackwards = true;
    if (!($in("immediateRender", param3))) {
      param3.immediateRender = true;
    }
    return TweenMax.allTo(param1, param2, param3, param4, param5, param6);
  }

  static allFromTo(param1: any[], param2: number, param3: any, param4: any, param5: number = 0, param6: Function = null, param7: any[] = null): any[] {
    param2 = +param2; param5 = +param5;
    param4.startAt = param3;
    if (param3.immediateRender) {
      param4.immediateRender = true;
    }
    return TweenMax.allTo(param1, param2, param4, param5, param6, param7);
  }

  static delayedCall(param1: number, param2: Function, param3: any[] = null, param4: boolean = false): TweenMax {
    param1 = +param1;
    return new TweenMax(param2, 0, { "delay": param1, "onComplete": param2, "onCompleteParams": param3, "immediateRender": false, "useFrames": param4, "overwrite": 0 });
  }

  static getTweensOf(param1: any): any[] {
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc2_: any[] = TweenLite.masterList.get(param1);
    var _loc3_: any[] = [];
    if (_loc2_) {
      _loc4_ = _loc2_.length;
      _loc5_ = 0;
      while (--_loc4_ > -1) {
        if (!(_loc2_[_loc4_] as TweenLite).gc) {
          var _loc6_: any = _loc5_++;
          _loc3_[_loc6_] = _loc2_[_loc4_];
        }
      }
    }
    return _loc3_;
  }

  static isTweening(param1: any): boolean {
    var _loc4_: TweenLite = null;
    var _loc2_: any[] = TweenMax.getTweensOf(param1);
    var _loc3_: number = _loc2_.length;
    while (--_loc3_ > -1) {
      _loc4_ = _loc2_[_loc3_];
      if (_loc4_.active || _loc4_.cachedStartTime == _loc4_.timeline.cachedTime && _loc4_.timeline.active) {
        return true;
      }
    }
    return false;
  }

  static getAllTweens(): any[] {
    var _loc4_: any[] = null;
    var _loc5_: number = 0;
    var _loc1_: Dictionary = TweenLite.masterList;
    var _loc2_: number = 0;
    var _loc3_: any[] = [];
    for (_loc4_ of $each(_loc1_)) {
      _loc5_ = _loc4_.length;
      while (--_loc5_ > -1) {
        if (!(_loc4_[_loc5_] as TweenLite).gc) {
          var _loc8_: any = _loc2_++;
          _loc3_[_loc8_] = _loc4_[_loc5_];
        }
      }
    }
    return _loc3_;
  }

  static killAll(param1: boolean = false, param2: boolean = true, param3: boolean = true): void {
    var _loc5_: boolean = false;
    var _loc4_: any[] = TweenMax.getAllTweens();
    var _loc6_: number = _loc4_.length;
    while (--_loc6_ > -1) {
      _loc5_ = _loc4_[_loc6_].target == _loc4_[_loc6_].vars.onComplete;
      if (_loc5_ == param3 || _loc5_ != param2) {
        if (param1) {
          _loc4_[_loc6_].complete(false);
        }
        else {
          _loc4_[_loc6_].setEnabled(false, false);
        }
      }
    }
  }

  static killChildTweensOf(param1: DisplayObjectContainer, param2: boolean = false): void {
    var _loc4_: any = null;
    var _loc5_: DisplayObjectContainer = null;
    var _loc3_: any[] = TweenMax.getAllTweens();
    var _loc6_: number = _loc3_.length;
    while (--_loc6_ > -1) {
      _loc4_ = _loc3_[_loc6_].target;
      if ($is(_loc4_, DisplayObject)) {
        _loc5_ = _loc4_.parent;
        while (_loc5_) {
          if (_loc5_ == param1) {
            if (param2) {
              _loc3_[_loc6_].complete(false);
            }
            else {
              _loc3_[_loc6_].setEnabled(false, false);
            }
          }
          _loc5_ = _loc5_.parent;
        }
      }
    }
  }

  static pauseAll(param1: boolean = true, param2: boolean = true): void {
    TweenMax.changePause(true, param1, param2);
  }

  static resumeAll(param1: boolean = true, param2: boolean = true): void {
    TweenMax.changePause(false, param1, param2);
  }

  static changePause(param1: boolean, param2: boolean = true, param3: boolean = false): void {
    var _loc5_: boolean = false;
    var _loc4_: any[] = TweenMax.getAllTweens();
    var _loc6_: number = _loc4_.length;
    while (--_loc6_ > -1) {
      _loc5_ = (_loc4_[_loc6_] as TweenLite).target == (_loc4_[_loc6_] as TweenLite).vars.onComplete;
      if (_loc5_ == param3 || _loc5_ != param2) {
        (_loc4_[_loc6_] as TweenCore).paused = param1;
      }
    }
  }

  static get globalTimeScale(): number {
    return TweenLite.rootTimeline == null ? Number(Number(1)) : Number(Number(TweenLite.rootTimeline.cachedTimeScale));
  }

  static set globalTimeScale(param1: number) {
    param1 = +param1;
    if (param1 == 0) {
      param1 = 0.0001;
    }
    if (TweenLite.rootTimeline == null) {
      TweenLite.to({}, 0, {});
    }
    var _loc2_: SimpleTimeline = TweenLite.rootTimeline;
    var _loc3_: number = getTimer() * 0.001;
    _loc2_.cachedStartTime = _loc3_ - (_loc3_ - _loc2_.cachedStartTime) * _loc2_.cachedTimeScale / param1;
    _loc2_ = TweenLite.rootFramesTimeline;
    _loc3_ = TweenLite.rootFrame;
    _loc2_.cachedStartTime = _loc3_ - (_loc3_ - _loc2_.cachedStartTime) * _loc2_.cachedTimeScale / param1;
    TweenLite.rootFramesTimeline.cachedTimeScale = TweenLite.rootTimeline.cachedTimeScale = param1;
  }

  init(): void {
    var _loc1_: TweenMax = null;
    if (this.vars.startAt) {
      this.vars.startAt.overwrite = 0;
      this.vars.startAt.immediateRender = true;
      _loc1_ = new TweenMax(this.target, 0, this.vars.startAt);
    }
    if (this._dispatcher) {
      this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.INIT));
    }
    super.init();
    if (TweenLite.fastEaseLookup.has(this._ease)) {
      this._easeType = int(TweenLite.fastEaseLookup.get(this._ease)[0]);
      this._easePower = int(TweenLite.fastEaseLookup.get(this._ease)[1]);
    }
  }

  invalidate(): void {
    this.yoyo = Boolean(this.vars.yoyo == true);
    this._repeat = !!Boolean(this.vars.repeat) ? int(int(Number(this.vars.repeat))) : int(int(0));
    this._repeatDelay = !!Boolean(this.vars.repeatDelay) ? Number(Number(Number(this.vars.repeatDelay))) : Number(Number(0));
    this._hasUpdateListener = false;
    if (this.vars.onCompleteListener != null || this.vars.onUpdateListener != null || this.vars.onStartListener != null) {
      this.initDispatcher();
    }
    this.setDirtyCache(true);
    super.invalidate();
  }

  updateTo(param1: any, param2: boolean = false): void {
    var _loc4_: any = null;
    var _loc5_: number = NaN;
    var _loc6_: PropTween = null;
    var _loc7_: number = NaN;
    var _loc3_: number = this.ratio;
    if (param2 && this.timeline != null && this.cachedStartTime < this.timeline.cachedTime) {
      this.cachedStartTime = this.timeline.cachedTime;
      this.setDirtyCache(false);
      if (this.gc) {
        this.setEnabled(true, false);
      }
      else {
        this.timeline.insert(this, this.cachedStartTime - this._delay);
      }
    }
    for (_loc4_ of $keys(param1)) {
      $dset(this.vars, _loc4_, param1[_loc4_]);
    }
    if (this.initted) {
      this.initted = false;
      if (!param2) {
        if (this._notifyPluginsOfEnabled && this.cachedPT1) {
          TweenLite.onPluginEvent("onDisable", this);
        }
        this.init();
        if (!param2 && this.cachedTime > 0 && this.cachedTime < this.cachedDuration) {
          _loc5_ = 1 / (1 - _loc3_);
          _loc6_ = this.cachedPT1;
          while (_loc6_) {
            _loc7_ = _loc6_.start + _loc6_.change;
            _loc6_.change *= _loc5_;
            _loc6_.start = _loc7_ - _loc6_.change;
            _loc6_ = _loc6_.nextNode;
          }
        }
      }
    }
  }

  setDestination(param1: string, param2: any, param3: boolean = true): void {
    var _loc4_: any = {};
    $dset(_loc4_, param1, param2);
    this.updateTo(_loc4_, !param3);
  }

  killProperties(param1: any[]): void {
    var _loc2_: any = {};
    var _loc3_: number = param1.length;
    while (--_loc3_ > -1) {
      $dset(_loc2_, param1[_loc3_], true);
    }
    this.killVars(_loc2_);
  }

  renderTime(param1: number, param2: boolean = false, param3: boolean = false): void {
    param1 = +param1;
    var _loc6_: boolean = false;
    var _loc7_: boolean = false;
    var _loc8_: boolean = false;
    var _loc10_: number = NaN;
    var _loc11_: number = 0;
    var _loc12_: number = 0;
    var _loc13_: number = NaN;
    var _loc4_: number = !!this.cacheIsDirty ? Number(Number(this.totalDuration)) : Number(Number(this.cachedTotalDuration));
    var _loc5_: number = this.cachedTime;
    if (param1 >= _loc4_) {
      this.cachedTotalTime = _loc4_;
      this.cachedTime = this.cachedDuration;
      this.ratio = 1;
      _loc6_ = true;
      if (this.cachedDuration == 0) {
        if ((param1 == 0 || this._rawPrevTime < 0) && this._rawPrevTime != param1) {
          param3 = true;
        }
        this._rawPrevTime = param1;
      }
    }
    else if (param1 <= 0) {
      if (param1 < 0) {
        this.active = false;
        if (this.cachedDuration == 0) {
          if (this._rawPrevTime >= 0) {
            param3 = true;
            _loc6_ = true;
          }
          this._rawPrevTime = param1;
        }
      }
      else if (param1 == 0 && !this.initted) {
        param3 = true;
      }
      this.cachedTotalTime = this.cachedTime = this.ratio = 0;
      if (this.cachedReversed && _loc5_ != 0) {
        _loc6_ = true;
      }
    }
    else {
      this.cachedTotalTime = this.cachedTime = param1;
      _loc8_ = true;
    }
    if (this._repeat != 0) {
      _loc10_ = this.cachedDuration + this._repeatDelay;
      if (_loc6_) {
        if (this.yoyo && this._repeat % 2) {
          this.cachedTime = this.ratio = 0;
        }
      }
      else if (param1 > 0) {
        _loc11_ = this._cyclesComplete;
        this._cyclesComplete = this.cachedTotalTime / _loc10_ >> 0;
        if (this._cyclesComplete == this.cachedTotalTime / _loc10_) {
          --this._cyclesComplete;
        }
        if (_loc11_ != this._cyclesComplete) {
          _loc7_ = true;
        }
        this.cachedTime = (this.cachedTotalTime / _loc10_ - this._cyclesComplete) * _loc10_;
        if (this.yoyo && this._cyclesComplete % 2) {
          this.cachedTime = this.cachedDuration - this.cachedTime;
        }
        else if (this.cachedTime >= this.cachedDuration) {
          this.cachedTime = this.cachedDuration;
          this.ratio = 1;
          _loc8_ = false;
        }
        if (this.cachedTime <= 0) {
          this.cachedTime = this.ratio = 0;
          _loc8_ = false;
        }
      }
      else {
        this._cyclesComplete = 0;
      }
    }
    if (_loc5_ == this.cachedTime && !param3) {
      return;
    }
    if (!this.initted) {
      this.init();
    }
    if (!this.active && !this.cachedPaused) {
      this.active = true;
    }
    if (_loc8_) {
      if (this._easeType) {
        _loc12_ = this._easePower;
        _loc13_ = this.cachedTime / this.cachedDuration;
        if (this._easeType == 2) {
          this.ratio = _loc13_ = 1 - _loc13_;
          while (--_loc12_ > -1) {
            this.ratio = _loc13_ * this.ratio;
          }
          this.ratio = 1 - this.ratio;
        }
        else if (this._easeType == 1) {
          this.ratio = _loc13_;
          while (--_loc12_ > -1) {
            this.ratio = _loc13_ * this.ratio;
          }
        }
        else if (_loc13_ < 0.5) {
          this.ratio = _loc13_ = _loc13_ * 2;
          while (--_loc12_ > -1) {
            this.ratio = _loc13_ * this.ratio;
          }
          this.ratio *= 0.5;
        }
        else {
          this.ratio = _loc13_ = (1 - _loc13_) * 2;
          while (--_loc12_ > -1) {
            this.ratio = _loc13_ * this.ratio;
          }
          this.ratio = 1 - 0.5 * this.ratio;
        }
      }
      else {
        this.ratio = Number(this._ease(this.cachedTime, 0, 1, this.cachedDuration));
      }
    }
    if (_loc5_ == 0 && (this.cachedTotalTime != 0 || this.cachedDuration == 0) && !param2) {
      if (this.vars.onStart) {
        this.vars.onStart.apply(null, this.vars.onStartParams);
      }
      if (this._dispatcher) {
        this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.START));
      }
    }
    var _loc9_: PropTween = this.cachedPT1;
    while (_loc9_) {
      $dset(_loc9_.target, _loc9_.property, _loc9_.start + this.ratio * _loc9_.change);
      _loc9_ = _loc9_.nextNode;
    }
    if (this._hasUpdate && !param2) {
      this.vars.onUpdate.apply(null, this.vars.onUpdateParams);
    }
    if (this._hasUpdateListener && !param2) {
      this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.UPDATE));
    }
    if (_loc6_ && !this.gc) {
      if (this._hasPlugins && this.cachedPT1) {
        TweenLite.onPluginEvent("onComplete", this);
      }
      this.complete(true, param2);
    }
    else if (_loc7_ && !param2 && !this.gc) {
      if (this.vars.onRepeat) {
        this.vars.onRepeat.apply(null, this.vars.onRepeatParams);
      }
      if (this._dispatcher) {
        this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.REPEAT));
      }
    }
  }

  complete(param1: boolean = false, param2: boolean = false): void {
    super.complete(param1, param2);
    if (!param2 && this._dispatcher) {
      if (this.cachedTotalTime == this.cachedTotalDuration && !this.cachedReversed) {
        this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.COMPLETE));
      }
      else if (this.cachedReversed && this.cachedTotalTime == 0) {
        this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.REVERSE_COMPLETE));
      }
    }
  }

  initDispatcher(): void {
    if (this._dispatcher == null) {
      this._dispatcher = new EventDispatcher(this);
    }
    if ($is(this.vars.onInitListener, "Function")) {
      this._dispatcher.addEventListener(TweenEvent.INIT, this.vars.onInitListener, false, 0, true);
    }
    if ($is(this.vars.onStartListener, "Function")) {
      this._dispatcher.addEventListener(TweenEvent.START, this.vars.onStartListener, false, 0, true);
    }
    if ($is(this.vars.onUpdateListener, "Function")) {
      this._dispatcher.addEventListener(TweenEvent.UPDATE, this.vars.onUpdateListener, false, 0, true);
      this._hasUpdateListener = true;
    }
    if ($is(this.vars.onCompleteListener, "Function")) {
      this._dispatcher.addEventListener(TweenEvent.COMPLETE, this.vars.onCompleteListener, false, 0, true);
    }
    if ($is(this.vars.onRepeatListener, "Function")) {
      this._dispatcher.addEventListener(TweenEvent.REPEAT, this.vars.onRepeatListener, false, 0, true);
    }
    if ($is(this.vars.onReverseCompleteListener, "Function")) {
      this._dispatcher.addEventListener(TweenEvent.REVERSE_COMPLETE, this.vars.onReverseCompleteListener, false, 0, true);
    }
  }

  addEventListener(param1: string, param2: Function, param3: boolean = false, param4: number = 0, param5: boolean = false): void {
    param4 |= 0;
    if (this._dispatcher == null) {
      this.initDispatcher();
    }
    if (param1 == TweenEvent.UPDATE) {
      this._hasUpdateListener = true;
    }
    this._dispatcher.addEventListener(param1, param2, param3, param4, param5);
  }

  removeEventListener(param1: string, param2: Function, param3: boolean = false): void {
    if (this._dispatcher) {
      this._dispatcher.removeEventListener(param1, param2, param3);
    }
  }

  hasEventListener(param1: string): boolean {
    return this._dispatcher == null ? Boolean(Boolean(false)) : Boolean(Boolean(this._dispatcher.hasEventListener(param1)));
  }

  willTrigger(param1: string): boolean {
    return this._dispatcher == null ? Boolean(Boolean(false)) : Boolean(Boolean(this._dispatcher.willTrigger(param1)));
  }

  dispatchEvent(param1: Event): boolean {
    return this._dispatcher == null ? Boolean(Boolean(false)) : Boolean(Boolean(this._dispatcher.dispatchEvent(param1)));
  }

  get currentProgress(): number {
    return this.cachedTime / this.duration;
  }

  set currentProgress(param1: number) {
    param1 = +param1;
    if (this._cyclesComplete == 0) {
      this.setTotalTime(this.duration * param1, false);
    }
    else {
      this.setTotalTime(this.duration * param1 + this._cyclesComplete * this.cachedDuration, false);
    }
  }

  get totalProgress(): number {
    return this.cachedTotalTime / this.totalDuration;
  }

  set totalProgress(param1: number) {
    param1 = +param1;
    this.setTotalTime(this.totalDuration * param1, false);
  }

  set currentTime(param1: number) {
    param1 = +param1;
    if (this._cyclesComplete != 0) {
      if (this.yoyo && this._cyclesComplete % 2 == 1) {
        param1 = this.duration - param1 + this._cyclesComplete * (this.cachedDuration + this._repeatDelay);
      }
      else {
        param1 += this._cyclesComplete * (this.duration + this._repeatDelay);
      }
    }
    this.setTotalTime(param1, false);
  }

  get totalDuration(): number {
    if (this.cacheIsDirty) {
      this.cachedTotalDuration = this._repeat == -1 ? Number(Number(999999999999)) : Number(Number(this.cachedDuration * (this._repeat + 1) + this._repeatDelay * this._repeat));
      this.cacheIsDirty = false;
    }
    return this.cachedTotalDuration;
  }

  set totalDuration(param1: number) {
    param1 = +param1;
    if (this._repeat == -1) {
      return;
    }
    this.duration = (param1 - this._repeat * this._repeatDelay) / (this._repeat + 1);
  }

  get timeScale(): number {
    return this.cachedTimeScale;
  }

  set timeScale(param1: number) {
    param1 = +param1;
    if (param1 == 0) {
      param1 = 0.0001;
    }
    var _loc2_: number = this.cachedPauseTime || this.cachedPauseTime == 0 ? Number(Number(this.cachedPauseTime)) : Number(Number(this.timeline.cachedTotalTime));
    this.cachedStartTime = _loc2_ - (_loc2_ - this.cachedStartTime) * this.cachedTimeScale / param1;
    this.cachedTimeScale = param1;
    this.setDirtyCache(false);
  }

  get repeat(): number {
    return this._repeat;
  }

  set repeat(param1: number) {
    param1 |= 0;
    this._repeat = param1;
    this.setDirtyCache(true);
  }

  get repeatDelay(): number {
    return this._repeatDelay;
  }

  set repeatDelay(param1: number) {
    param1 = +param1;
    this._repeatDelay = param1;
    this.setDirtyCache(true);
  }

  get currentTime(): any { return super.currentTime; }
}
$class(TweenMax, "com.greensock.TweenMax", {
  fields(this: TweenMax) {
    this._dispatcher ??= null;
    this._hasUpdateListener ??= false;
    this._repeat = 0;
    this._repeatDelay = 0;
    this._cyclesComplete = 0;
    this._easePower ??= 0;
    this._easeType ??= 0;
    this.yoyo ??= false;
  },
  describe: "v:yoyo:Boolean;a:currentProgress:Number:readwrite;a:totalProgress:Number:readwrite;a:currentTime:Number:writeonly;a:totalDuration:Number:readwrite;a:timeScale:Number:readwrite;a:repeat:int:readwrite;a:repeatDelay:Number:readwrite",
});
$statics(TweenMax, ["_overwriteMode","killTweensOf","killDelayedCallsTo"], () => {
  TweenMax._overwriteMode = !!OverwriteManager.enabled ? int(int(OverwriteManager.mode)) : int(int(OverwriteManager.init(2)));
  TweenMax.killTweensOf = $m(TweenLite, "killTweensOf");
  TweenMax.killDelayedCallsTo = $m(TweenLite, "killTweensOf");
  {
    TweenPlugin.activate([AutoAlphaPlugin, EndArrayPlugin, FramePlugin, RemoveTintPlugin, TintPlugin, VisiblePlugin, VolumePlugin, BevelFilterPlugin, BezierPlugin, BezierThroughPlugin, BlurFilterPlugin, ColorMatrixFilterPlugin, ColorTransformPlugin, DropShadowFilterPlugin, FrameLabelPlugin, GlowFilterPlugin, HexColorsPlugin, RoundPropsPlugin, ShortRotationPlugin, {}]);
  }
});
