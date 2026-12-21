// Gerado de `com/greensock/TimelineMax.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $in, $is, $keys, $m, $typeof, int } from "@ddt/flash/as3";
import { TimelineLite } from "./TimelineLite";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { TweenLite } from "./TweenLite";
import { TweenCore } from "./core/TweenCore";
import { TweenEvent } from "./events/TweenEvent";
import type { Event } from "@ddt/flash/events/Event";

export class TimelineMax extends TimelineLite {
  declare _repeat: number;
  declare _repeatDelay: number;
  declare _cyclesComplete: number;
  declare _dispatcher: EventDispatcher;
  declare _hasUpdateListener: boolean;
  declare yoyo: boolean;

  static readonly version: number = 1.64;

  constructor(param1: any = null) {
    super(param1);
    this._repeat = !!Boolean(this.vars.repeat) ? int(int(Number(this.vars.repeat))) : int(int(0));
    this._repeatDelay = !!Boolean(this.vars.repeatDelay) ? Number(Number(Number(this.vars.repeatDelay))) : Number(Number(0));
    this._cyclesComplete = 0;
    this.yoyo = Boolean(this.vars.yoyo == true);
    this.cacheIsDirty = true;
    if (this.vars.onCompleteListener != null || this.vars.onUpdateListener != null || this.vars.onStartListener != null || this.vars.onRepeatListener != null || this.vars.onReverseCompleteListener != null) {
      this.initDispatcher();
    }
  }

  static onInitTweenTo(param1: TweenLite, param2: TimelineMax, param3: number): void {
    param3 = +param3;
    param2.paused = true;
    if (!isNaN(param3)) {
      param2.currentTime = param3;
    }
    if (param1.vars.currentTime != param2.currentTime) {
      param1.duration = Math.abs(Number(param1.vars.currentTime) - param2.currentTime) / param2.cachedTimeScale;
    }
  }

  static easeNone(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return param1 / param4;
  }

  addCallback(param1: Function, param2: any, param3: any[] = null): TweenLite {
    var _loc4_: TweenLite = new TweenLite(param1, 0, { "onComplete": param1, "onCompleteParams": param3, "overwrite": 0, "immediateRender": false });
    this.insert(_loc4_, param2);
    return _loc4_;
  }

  removeCallback(param1: Function, param2: any = null): boolean {
    var _loc3_: any[] = null;
    var _loc4_: boolean = false;
    var _loc5_: number = 0;
    if (param2 == null) {
      return this.killTweensOf(param1, false);
    }
    if ($typeof(param2) == "string") {
      if (!($in(param2, this._labels))) {
        return false;
      }
      param2 = this._labels[param2];
    }
    _loc3_ = this.getTweensOf(param1, false);
    _loc5_ = _loc3_.length;
    while (--_loc5_ > -1) {
      if (_loc3_[_loc5_].cachedStartTime == param2) {
        this.remove($as(_loc3_[_loc5_], TweenCore));
        _loc4_ = true;
      }
    }
    return _loc4_;
  }

  tweenTo(param1: any, param2: any = null): TweenLite {
    var _loc4_: any = null;
    var _loc5_: TweenLite = null;
    var _loc3_: any = { "ease": $m(TimelineMax, "easeNone"), "overwrite": 2, "useFrames": this.useFrames, "immediateRender": false };
    for (_loc4_ of $keys(param2)) {
      $dset(_loc3_, _loc4_, param2[_loc4_]);
    }
    _loc3_.onInit = $m(TimelineMax, "onInitTweenTo");
    _loc3_.onInitParams = [null, this, NaN];
    _loc3_.currentTime = this.parseTimeOrLabel(param1);
    _loc5_ = new TweenLite(this, Number(Number(Math.abs(Number(_loc3_.currentTime) - this.cachedTime) / this.cachedTimeScale)) || Number(Number(0.001)), _loc3_);
    $dset(_loc5_.vars.onInitParams, 0, _loc5_);
    return _loc5_;
  }

  tweenFromTo(param1: any, param2: any, param3: any = null): TweenLite {
    var _loc4_: TweenLite = this.tweenTo(param2, param3);
    $dset(_loc4_.vars.onInitParams, 2, this.parseTimeOrLabel(param1));
    _loc4_.duration = Math.abs(Number(_loc4_.vars.currentTime) - _loc4_.vars.onInitParams[2]) / this.cachedTimeScale;
    return _loc4_;
  }

  renderTime(param1: number, param2: boolean = false, param3: boolean = false): void {
    param1 = +param1;
    var _loc8_: TweenCore = null;
    var _loc9_: boolean = false;
    var _loc10_: boolean = false;
    var _loc11_: boolean = false;
    var _loc12_: TweenCore = null;
    var _loc13_: number = NaN;
    var _loc15_: number = NaN;
    var _loc16_: number = 0;
    var _loc17_: boolean = false;
    var _loc18_: boolean = false;
    var _loc19_: boolean = false;
    if (this.gc) {
      this.setEnabled(true, false);
    }
    else if (!this.active && !this.cachedPaused) {
      this.active = true;
    }
    var _loc4_: number = !!this.cacheIsDirty ? Number(Number(this.totalDuration)) : Number(Number(this.cachedTotalDuration));
    var _loc5_: number = this.cachedTime;
    var _loc6_: number = this.cachedStartTime;
    var _loc7_: number = this.cachedTimeScale;
    var _loc14_: boolean = this.cachedPaused;
    if (param1 >= _loc4_) {
      if (this._rawPrevTime <= _loc4_ && this._rawPrevTime != param1) {
        if (!this.cachedReversed && this.yoyo && this._repeat % 2 != 0) {
          this.forceChildrenToBeginning(0, param2);
          this.cachedTime = 0;
        }
        else {
          this.forceChildrenToEnd(this.cachedDuration, param2);
          this.cachedTime = this.cachedDuration;
        }
        this.cachedTotalTime = _loc4_;
        _loc9_ = !this.hasPausedChild();
        _loc10_ = true;
        if (this.cachedDuration == 0 && _loc9_ && (param1 == 0 || this._rawPrevTime < 0)) {
          param3 = true;
        }
      }
    }
    else if (param1 <= 0) {
      if (param1 < 0) {
        this.active = false;
        if (this.cachedDuration == 0 && this._rawPrevTime >= 0) {
          param3 = true;
          _loc9_ = true;
        }
      }
      else if (param1 == 0 && !this.initted) {
        param3 = true;
      }
      if (this._rawPrevTime >= 0 && this._rawPrevTime != param1) {
        this.cachedTotalTime = 0;
        this.forceChildrenToBeginning(0, param2);
        this.cachedTime = 0;
        _loc10_ = true;
        if (this.cachedReversed) {
          _loc9_ = true;
        }
      }
    }
    else {
      this.cachedTotalTime = this.cachedTime = param1;
    }
    this._rawPrevTime = param1;
    if (this._repeat != 0) {
      _loc15_ = this.cachedDuration + this._repeatDelay;
      _loc16_ = this._cyclesComplete;
      if (_loc9_) {
        if (this.yoyo && this._repeat % 2) {
          this.cachedTime = 0;
        }
      }
      else if (param1 > 0) {
        this._cyclesComplete = this.cachedTotalTime / _loc15_ >> 0;
        if (this._cyclesComplete == this.cachedTotalTime / _loc15_) {
          --this._cyclesComplete;
        }
        if (_loc16_ != this._cyclesComplete) {
          _loc11_ = true;
        }
        this.cachedTime = (this.cachedTotalTime / _loc15_ - this._cyclesComplete) * _loc15_;
        if (this.yoyo && this._cyclesComplete % 2) {
          this.cachedTime = this.cachedDuration - this.cachedTime;
        }
        else if (this.cachedTime >= this.cachedDuration) {
          this.cachedTime = this.cachedDuration;
        }
        if (this.cachedTime < 0) {
          this.cachedTime = 0;
        }
      }
      else {
        this._cyclesComplete = 0;
      }
      if (_loc11_ && !_loc9_ && (this.cachedTime != _loc5_ || param3)) {
        _loc17_ = Boolean(!this.yoyo || this._cyclesComplete % 2 == 0);
        _loc18_ = Boolean(!this.yoyo || _loc16_ % 2 == 0);
        _loc19_ = Boolean(_loc17_ == _loc18_);
        if (_loc16_ > this._cyclesComplete) {
          _loc18_ = !_loc18_;
        }
        if (_loc18_) {
          _loc5_ = this.forceChildrenToEnd(this.cachedDuration, param2);
          if (_loc19_) {
            _loc5_ = this.forceChildrenToBeginning(0, true);
          }
        }
        else {
          _loc5_ = this.forceChildrenToBeginning(0, param2);
          if (_loc19_) {
            _loc5_ = this.forceChildrenToEnd(this.cachedDuration, true);
          }
        }
        _loc10_ = false;
      }
    }
    if (this.cachedTime == _loc5_ && !param3) {
      return;
    }
    if (!this.initted) {
      this.initted = true;
    }
    if (_loc5_ == 0 && this.cachedTotalTime != 0 && !param2) {
      if (this.vars.onStart) {
        this.vars.onStart.apply(null, this.vars.onStartParams);
      }
      if (this._dispatcher) {
        this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.START));
      }
    }
    if (!_loc10_) {
      if (this.cachedTime - _loc5_ > 0) {
        _loc8_ = this._firstChild;
        while (_loc8_) {
          _loc12_ = _loc8_.nextNode;
          if (this.cachedPaused && !_loc14_) {
            break;
          }
          if (_loc8_.active || !_loc8_.cachedPaused && _loc8_.cachedStartTime <= this.cachedTime && !_loc8_.gc) {
            if (!_loc8_.cachedReversed) {
              _loc8_.renderTime((this.cachedTime - _loc8_.cachedStartTime) * _loc8_.cachedTimeScale, param2, false);
            }
            else {
              _loc13_ = !!_loc8_.cacheIsDirty ? Number(Number(_loc8_.totalDuration)) : Number(Number(_loc8_.cachedTotalDuration));
              _loc8_.renderTime(_loc13_ - (this.cachedTime - _loc8_.cachedStartTime) * _loc8_.cachedTimeScale, param2, false);
            }
          }
          _loc8_ = _loc12_;
        }
      }
      else {
        _loc8_ = this._lastChild;
        while (_loc8_) {
          _loc12_ = _loc8_.prevNode;
          if (this.cachedPaused && !_loc14_) {
            break;
          }
          if (_loc8_.active || !_loc8_.cachedPaused && _loc8_.cachedStartTime <= _loc5_ && !_loc8_.gc) {
            if (!_loc8_.cachedReversed) {
              _loc8_.renderTime((this.cachedTime - _loc8_.cachedStartTime) * _loc8_.cachedTimeScale, param2, false);
            }
            else {
              _loc13_ = !!_loc8_.cacheIsDirty ? Number(Number(_loc8_.totalDuration)) : Number(Number(_loc8_.cachedTotalDuration));
              _loc8_.renderTime(_loc13_ - (this.cachedTime - _loc8_.cachedStartTime) * _loc8_.cachedTimeScale, param2, false);
            }
          }
          _loc8_ = _loc12_;
        }
      }
    }
    if (this._hasUpdate && !param2) {
      this.vars.onUpdate.apply(null, this.vars.onUpdateParams);
    }
    if (this._hasUpdateListener && !param2) {
      this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.UPDATE));
    }
    if (_loc9_ && (_loc6_ == this.cachedStartTime || _loc7_ != this.cachedTimeScale) && (_loc4_ >= this.totalDuration || this.cachedTime == 0)) {
      this.complete(true, param2);
    }
    else if (_loc11_ && !param2) {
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
    if (this._dispatcher && !param2) {
      if (this.cachedReversed && this.cachedTotalTime == 0 && this.cachedDuration != 0) {
        this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.REVERSE_COMPLETE));
      }
      else {
        this._dispatcher.dispatchEvent(new TweenEvent(TweenEvent.COMPLETE));
      }
    }
  }

  getActive(param1: boolean = true, param2: boolean = true, param3: boolean = false): any[] {
    var _loc6_: number = 0;
    var _loc4_: any[] = [];
    var _loc5_: any[] = this.getChildren(param1, param2, param3);
    var _loc7_: number = _loc5_.length;
    var _loc8_: number = 0;
    _loc6_ = 0;
    while (_loc6_ < _loc7_) {
      if ((_loc5_[_loc6_] as TweenCore).active) {
        var _loc9_: any = _loc8_++;
        _loc4_[_loc9_] = _loc5_[_loc6_];
      }
      _loc6_ += 1;
    }
    return _loc4_;
  }

  invalidate(): void {
    this._repeat = !!Boolean(this.vars.repeat) ? int(int(Number(this.vars.repeat))) : int(int(0));
    this._repeatDelay = !!Boolean(this.vars.repeatDelay) ? Number(Number(Number(this.vars.repeatDelay))) : Number(Number(0));
    this.yoyo = Boolean(this.vars.yoyo == true);
    if (this.vars.onCompleteListener != null || this.vars.onUpdateListener != null || this.vars.onStartListener != null || this.vars.onRepeatListener != null || this.vars.onReverseCompleteListener != null) {
      this.initDispatcher();
    }
    this.setDirtyCache(true);
    super.invalidate();
  }

  getLabelAfter(param1: number = NaN): string {
    param1 = +param1;
    if (!param1 && param1 != 0) {
      param1 = this.cachedTime;
    }
    var _loc2_: any[] = this.getLabelsArray();
    var _loc3_: number = _loc2_.length;
    var _loc4_: number = 0;
    while (_loc4_ < _loc3_) {
      if (_loc2_[_loc4_].time > param1) {
        return _loc2_[_loc4_].name;
      }
      _loc4_ += 1;
    }
    return null;
  }

  getLabelBefore(param1: number = NaN): string {
    param1 = +param1;
    if (!param1 && param1 != 0) {
      param1 = this.cachedTime;
    }
    var _loc2_: any[] = this.getLabelsArray();
    var _loc3_: number = _loc2_.length;
    while (--_loc3_ > -1) {
      if (_loc2_[_loc3_].time < param1) {
        return _loc2_[_loc3_].name;
      }
    }
    return null;
  }

  getLabelsArray(): any[] {
    var _loc2_: any = null;
    var _loc1_: any[] = [];
    for (_loc2_ of $keys(this._labels)) {
      _loc1_[_loc1_.length] = { "time": this._labels[_loc2_], "name": _loc2_ };
    }
    _loc1_.sortOn("time", Array.NUMERIC);
    return _loc1_;
  }

  initDispatcher(): void {
    if (this._dispatcher == null) {
      this._dispatcher = new EventDispatcher(this);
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
    if (this._dispatcher != null) {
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

  get totalProgress(): number {
    return this.cachedTotalTime / this.totalDuration;
  }

  set totalProgress(param1: number) {
    param1 = +param1;
    this.setTotalTime(this.totalDuration * param1, false);
  }

  get totalDuration(): number {
    var _loc1_: number = NaN;
    if (this.cacheIsDirty) {
      _loc1_ = super.totalDuration;
      this.cachedTotalDuration = this._repeat == -1 ? Number(Number(999999999999)) : Number(Number(this.cachedDuration * (this._repeat + 1) + this._repeatDelay * this._repeat));
    }
    return this.cachedTotalDuration;
  }

  set currentTime(param1: number) {
    param1 = +param1;
    if (this._cyclesComplete == 0) {
      this.setTotalTime(param1, false);
    }
    else if (this.yoyo && this._cyclesComplete % 2 == 1) {
      this.setTotalTime(this.duration - param1 + this._cyclesComplete * (this.cachedDuration + this._repeatDelay), false);
    }
    else {
      this.setTotalTime(param1 + this._cyclesComplete * (this.duration + this._repeatDelay), false);
    }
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

  get currentLabel(): string {
    return this.getLabelBefore(this.cachedTime + 1e-8);
  }

  set totalDuration(value: any) { super.totalDuration = value; }
  get currentTime(): any { return super.currentTime; }
}
$class(TimelineMax, "com.greensock.TimelineMax", {
  fields(this: TimelineMax) {
    this._repeat ??= 0;
    this._repeatDelay ??= NaN;
    this._cyclesComplete ??= 0;
    this._dispatcher ??= null;
    this._hasUpdateListener ??= false;
    this.yoyo ??= false;
  },
  describe: "v:yoyo:Boolean;a:totalProgress:Number:readwrite;a:totalDuration:Number:readonly;a:currentTime:Number:writeonly;a:repeat:int:readwrite;a:repeatDelay:Number:readwrite;a:currentLabel:String:readonly",
});
