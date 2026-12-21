// Gerado de `com/greensock/TimelineLite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $in, $is, $keys, $statics, $typeof, int } from "@ddt/flash/as3";
import { SimpleTimeline } from "./core/SimpleTimeline";
import { TweenCore } from "./core/TweenCore";
import { TweenLite } from "./TweenLite";
import { OverwriteManager } from "./OverwriteManager";

export class TimelineLite extends SimpleTimeline {
  declare _labels: any;
  declare _endCaps: any[];

  static readonly version: number = 1.64;
  declare static _overwriteMode: number;

  constructor(param1: any = null) {
    super(param1);
    this._endCaps = [null, null];
    this._labels = {};
    this.autoRemoveChildren = Boolean(this.vars.autoRemoveChildren == true);
    this._hasUpdate = Boolean($typeof(this.vars.onUpdate) == "function");
    if ($is(this.vars.tweens, "Array")) {
      this.insertMultiple(this.vars.tweens, 0, this.vars.align != null ? this.vars.align : "normal", !!Boolean(this.vars.stagger) ? Number(Number(Number(this.vars.stagger))) : Number(Number(0)));
    }
  }

  remove(param1: TweenCore, param2: boolean = false): void {
    if (param1.cachedOrphan) {
      return;
    }
    if (!param2) {
      param1.setEnabled(false, true);
    }
    var _loc3_: TweenCore = !!this.gc ? this._endCaps[0] : this._firstChild;
    var _loc4_: TweenCore = !!this.gc ? this._endCaps[1] : this._lastChild;
    if (param1.nextNode) {
      param1.nextNode.prevNode = param1.prevNode;
    }
    else if (_loc4_ == param1) {
      _loc4_ = param1.prevNode;
    }
    if (param1.prevNode) {
      param1.prevNode.nextNode = param1.nextNode;
    }
    else if (_loc3_ == param1) {
      _loc3_ = param1.nextNode;
    }
    if (this.gc) {
      this._endCaps[0] = _loc3_;
      this._endCaps[1] = _loc4_;
    }
    else {
      this._firstChild = _loc3_;
      this._lastChild = _loc4_;
    }
    param1.cachedOrphan = true;
    this.setDirtyCache(true);
  }

  insert(param1: TweenCore, param2: any = 0): TweenCore {
    var _loc5_: TweenCore = null;
    var _loc6_: number = NaN;
    var _loc7_: SimpleTimeline = null;
    if ($typeof(param2) == "string") {
      if (!($in(param2, this._labels))) {
        this.addLabel(param2, this.duration);
      }
      param2 = Number(this._labels[param2]);
    }
    if (!param1.cachedOrphan && param1.timeline) {
      param1.timeline.remove(param1, true);
    }
    param1.timeline = this;
    param1.cachedStartTime = Number(param2) + param1.delay;
    if (param1.cachedPaused) {
      param1.cachedPauseTime = param1.cachedStartTime + (this.rawTime - param1.cachedStartTime) / param1.cachedTimeScale;
    }
    if (param1.gc) {
      param1.setEnabled(true, true);
    }
    this.setDirtyCache(true);
    var _loc3_: TweenCore = !!this.gc ? this._endCaps[0] : this._firstChild;
    var _loc4_: TweenCore = !!this.gc ? this._endCaps[1] : this._lastChild;
    if (_loc4_ == null) {
      _loc3_ = _loc4_ = param1;
      param1.nextNode = param1.prevNode = null;
    }
    else {
      _loc5_ = _loc4_;
      _loc6_ = param1.cachedStartTime;
      while (_loc5_ != null && _loc6_ < _loc5_.cachedStartTime) {
        _loc5_ = _loc5_.prevNode;
      }
      if (_loc5_ == null) {
        _loc3_.prevNode = param1;
        param1.nextNode = _loc3_;
        param1.prevNode = null;
        _loc3_ = param1;
      }
      else {
        if (_loc5_.nextNode) {
          _loc5_.nextNode.prevNode = param1;
        }
        else if (_loc5_ == _loc4_) {
          _loc4_ = param1;
        }
        param1.prevNode = _loc5_;
        param1.nextNode = _loc5_.nextNode;
        _loc5_.nextNode = param1;
      }
    }
    param1.cachedOrphan = false;
    if (this.gc) {
      this._endCaps[0] = _loc3_;
      this._endCaps[1] = _loc4_;
    }
    else {
      this._firstChild = _loc3_;
      this._lastChild = _loc4_;
    }
    if (this.gc && this.cachedStartTime + (param1.cachedStartTime + param1.cachedTotalDuration / param1.cachedTimeScale) / this.cachedTimeScale > this.timeline.cachedTime) {
      this.setEnabled(true, false);
      _loc7_ = this.timeline;
      while (_loc7_.gc && _loc7_.timeline) {
        if (_loc7_.cachedStartTime + _loc7_.totalDuration / _loc7_.cachedTimeScale > _loc7_.timeline.cachedTime) {
          _loc7_.setEnabled(true, false);
        }
        _loc7_ = _loc7_.timeline;
      }
    }
    return param1;
  }

  append(param1: TweenCore, param2: number = 0): TweenCore {
    param2 = +param2;
    return this.insert(param1, this.duration + param2);
  }

  prepend(param1: TweenCore, param2: boolean = false): TweenCore {
    this.shiftChildren(param1.totalDuration / param1.cachedTimeScale + param1.delay, param2, 0);
    return this.insert(param1, 0);
  }

  insertMultiple(param1: any[], param2: any = 0, param3: string = "normal", param4: number = 0): any[] {
    param4 = +param4;
    var _loc5_: number = 0;
    var _loc6_: TweenCore = null;
    var _loc7_: number = Number(Number(Number(param2))) || Number(Number(0));
    var _loc8_: number = param1.length;
    if ($typeof(param2) == "string") {
      if (!($in(param2, this._labels))) {
        this.addLabel(param2, this.duration);
      }
      _loc7_ = Number(this._labels[param2]);
    }
    _loc5_ = 0;
    while (_loc5_ < _loc8_) {
      _loc6_ = $as(param1[_loc5_], TweenCore);
      this.insert(_loc6_, _loc7_);
      if (param3 == "sequence") {
        _loc7_ = _loc6_.cachedStartTime + _loc6_.totalDuration / _loc6_.cachedTimeScale;
      }
      else if (param3 == "start") {
        _loc6_.cachedStartTime -= _loc6_.delay;
      }
      _loc7_ += param4;
      _loc5_ += 1;
    }
    return param1;
  }

  appendMultiple(param1: any[], param2: number = 0, param3: string = "normal", param4: number = 0): any[] {
    param2 = +param2; param4 = +param4;
    return this.insertMultiple(param1, this.duration + param2, param3, param4);
  }

  prependMultiple(param1: any[], param2: string = "normal", param3: number = 0, param4: boolean = false): any[] {
    param3 = +param3;
    var _loc5_: TimelineLite = new TimelineLite({ "tweens": param1, "align": param2, "stagger": param3 });
    this.shiftChildren(_loc5_.duration, param4, 0);
    this.insertMultiple(param1, 0, param2, param3);
    _loc5_.kill();
    return param1;
  }

  addLabel(param1: string, param2: number): void {
    param2 = +param2;
    $dset(this._labels, param1, param2);
  }

  removeLabel(param1: string): number {
    var _loc2_: number = Number(this._labels[param1]);
    delete this._labels[param1];
    return _loc2_;
  }

  getLabelTime(param1: string): number {
    return $in(param1, this._labels) ? Number(Number(Number(this._labels[param1]))) : Number(Number(-1));
  }

  parseTimeOrLabel(param1: any): number {
    if ($typeof(param1) == "string") {
      if (!($in(param1, this._labels))) {
        throw new Error("TimelineLite error: the " + param1 + " label was not found.");
      }
      return this.getLabelTime(String(param1));
    }
    return Number(param1);
  }

  stop(): void {
    this.paused = true;
  }

  gotoAndPlay(param1: any, param2: boolean = true): void {
    this.setTotalTime(this.parseTimeOrLabel(param1), param2);
    this.play();
  }

  gotoAndStop(param1: any, param2: boolean = true): void {
    this.setTotalTime(this.parseTimeOrLabel(param1), param2);
    this.paused = true;
  }

  goto(param1: any, param2: boolean = true): void {
    this.setTotalTime(this.parseTimeOrLabel(param1), param2);
  }

  renderTime(param1: number, param2: boolean = false, param3: boolean = false): void {
    param1 = +param1;
    var _loc8_: TweenCore = null;
    var _loc9_: boolean = false;
    var _loc10_: boolean = false;
    var _loc11_: TweenCore = null;
    var _loc12_: number = NaN;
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
    var _loc13_: boolean = this.cachedPaused;
    if (param1 >= _loc4_) {
      if (this._rawPrevTime <= _loc4_ && this._rawPrevTime != param1) {
        this.cachedTotalTime = this.cachedTime = _loc4_;
        this.forceChildrenToEnd(_loc4_, param2);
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
        this.forceChildrenToBeginning(0, param2);
        this.cachedTotalTime = 0;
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
    if (this.cachedTime == _loc5_ && !param3) {
      return;
    }
    if (!this.initted) {
      this.initted = true;
    }
    if (_loc5_ == 0 && this.vars.onStart && this.cachedTime != 0 && !param2) {
      this.vars.onStart.apply(null, this.vars.onStartParams);
    }
    if (!_loc10_) {
      if (this.cachedTime - _loc5_ > 0) {
        _loc8_ = this._firstChild;
        while (_loc8_) {
          _loc11_ = _loc8_.nextNode;
          if (this.cachedPaused && !_loc13_) {
            break;
          }
          if (_loc8_.active || !_loc8_.cachedPaused && _loc8_.cachedStartTime <= this.cachedTime && !_loc8_.gc) {
            if (!_loc8_.cachedReversed) {
              _loc8_.renderTime((this.cachedTime - _loc8_.cachedStartTime) * _loc8_.cachedTimeScale, param2, false);
            }
            else {
              _loc12_ = !!_loc8_.cacheIsDirty ? Number(Number(_loc8_.totalDuration)) : Number(Number(_loc8_.cachedTotalDuration));
              _loc8_.renderTime(_loc12_ - (this.cachedTime - _loc8_.cachedStartTime) * _loc8_.cachedTimeScale, param2, false);
            }
          }
          _loc8_ = _loc11_;
        }
      }
      else {
        _loc8_ = this._lastChild;
        while (_loc8_) {
          _loc11_ = _loc8_.prevNode;
          if (this.cachedPaused && !_loc13_) {
            break;
          }
          if (_loc8_.active || !_loc8_.cachedPaused && _loc8_.cachedStartTime <= _loc5_ && !_loc8_.gc) {
            if (!_loc8_.cachedReversed) {
              _loc8_.renderTime((this.cachedTime - _loc8_.cachedStartTime) * _loc8_.cachedTimeScale, param2, false);
            }
            else {
              _loc12_ = !!_loc8_.cacheIsDirty ? Number(Number(_loc8_.totalDuration)) : Number(Number(_loc8_.cachedTotalDuration));
              _loc8_.renderTime(_loc12_ - (this.cachedTime - _loc8_.cachedStartTime) * _loc8_.cachedTimeScale, param2, false);
            }
          }
          _loc8_ = _loc11_;
        }
      }
    }
    if (this._hasUpdate && !param2) {
      this.vars.onUpdate.apply(null, this.vars.onUpdateParams);
    }
    if (_loc9_ && (_loc6_ == this.cachedStartTime || _loc7_ != this.cachedTimeScale) && (_loc4_ >= this.totalDuration || this.cachedTime == 0)) {
      this.complete(true, param2);
    }
  }

  forceChildrenToBeginning(param1: number, param2: boolean = false): number {
    param1 = +param1;
    var _loc4_: TweenCore = null;
    var _loc5_: number = NaN;
    var _loc3_: TweenCore = this._lastChild;
    var _loc6_: boolean = this.cachedPaused;
    while (_loc3_) {
      _loc4_ = _loc3_.prevNode;
      if (this.cachedPaused && !_loc6_) {
        break;
      }
      if (_loc3_.active || !_loc3_.cachedPaused && !_loc3_.gc && (_loc3_.cachedTotalTime != 0 || _loc3_.cachedDuration == 0)) {
        if (param1 == 0 && (_loc3_.cachedDuration != 0 || _loc3_.cachedStartTime == 0)) {
          _loc3_.renderTime(!!_loc3_.cachedReversed ? Number(Number(_loc3_.cachedTotalDuration)) : Number(Number(0)), param2, false);
        }
        else if (!_loc3_.cachedReversed) {
          _loc3_.renderTime((param1 - _loc3_.cachedStartTime) * _loc3_.cachedTimeScale, param2, false);
        }
        else {
          _loc5_ = !!_loc3_.cacheIsDirty ? Number(Number(_loc3_.totalDuration)) : Number(Number(_loc3_.cachedTotalDuration));
          _loc3_.renderTime(_loc5_ - (param1 - _loc3_.cachedStartTime) * _loc3_.cachedTimeScale, param2, false);
        }
      }
      _loc3_ = _loc4_;
    }
    return param1;
  }

  forceChildrenToEnd(param1: number, param2: boolean = false): number {
    param1 = +param1;
    var _loc4_: TweenCore = null;
    var _loc5_: number = NaN;
    var _loc3_: TweenCore = this._firstChild;
    var _loc6_: boolean = this.cachedPaused;
    while (_loc3_) {
      _loc4_ = _loc3_.nextNode;
      if (this.cachedPaused && !_loc6_) {
        break;
      }
      if (_loc3_.active || !_loc3_.cachedPaused && !_loc3_.gc && (_loc3_.cachedTotalTime != _loc3_.cachedTotalDuration || _loc3_.cachedDuration == 0)) {
        if (param1 == this.cachedDuration && (_loc3_.cachedDuration != 0 || _loc3_.cachedStartTime == this.cachedDuration)) {
          _loc3_.renderTime(!!_loc3_.cachedReversed ? Number(Number(0)) : Number(Number(_loc3_.cachedTotalDuration)), param2, false);
        }
        else if (!_loc3_.cachedReversed) {
          _loc3_.renderTime((param1 - _loc3_.cachedStartTime) * _loc3_.cachedTimeScale, param2, false);
        }
        else {
          _loc5_ = !!_loc3_.cacheIsDirty ? Number(Number(_loc3_.totalDuration)) : Number(Number(_loc3_.cachedTotalDuration));
          _loc3_.renderTime(_loc5_ - (param1 - _loc3_.cachedStartTime) * _loc3_.cachedTimeScale, param2, false);
        }
      }
      _loc3_ = _loc4_;
    }
    return param1;
  }

  hasPausedChild(): boolean {
    var _loc1_: TweenCore = !!this.gc ? this._endCaps[0] : this._firstChild;
    while (_loc1_) {
      if (_loc1_.cachedPaused || $is(_loc1_, TimelineLite) && ($as(_loc1_, TimelineLite)).hasPausedChild()) {
        return true;
      }
      _loc1_ = _loc1_.nextNode;
    }
    return false;
  }

  getChildren(param1: boolean = true, param2: boolean = true, param3: boolean = true, param4: number = -9.999999999E9): any[] {
    param4 = +param4;
    var _loc5_: any[] = [];
    var _loc6_: number = 0;
    var _loc7_: TweenCore = !!this.gc ? this._endCaps[0] : this._firstChild;
    while (_loc7_) {
      if (_loc7_.cachedStartTime >= param4) {
        if ($is(_loc7_, TweenLite)) {
          if (param2) {
            var _loc8_: any = _loc6_++;
            _loc5_[_loc8_] = _loc7_;
          }
        }
        else {
          if (param3) {
            _loc8_ = _loc6_++;
            _loc5_[_loc8_] = _loc7_;
          }
          if (param1) {
            _loc5_ = _loc5_.concat((_loc7_ as TimelineLite).getChildren(true, param2, param3));
          }
        }
      }
      _loc7_ = _loc7_.nextNode;
    }
    return _loc5_;
  }

  getTweensOf(param1: any, param2: boolean = true): any[] {
    var _loc5_: number = 0;
    var _loc3_: any[] = this.getChildren(param2, true, false);
    var _loc4_: any[] = [];
    var _loc6_: number = _loc3_.length;
    var _loc7_: number = 0;
    _loc5_ = 0;
    while (_loc5_ < _loc6_) {
      if ((_loc3_[_loc5_] as TweenLite).target == param1) {
        var _loc8_: any = _loc7_++;
        _loc4_[_loc8_] = _loc3_[_loc5_];
      }
      _loc5_ += 1;
    }
    return _loc4_;
  }

  shiftChildren(param1: number, param2: boolean = false, param3: number = 0): void {
    param1 = +param1; param3 = +param3;
    var _loc5_: any = null;
    var _loc4_: TweenCore = !!this.gc ? this._endCaps[0] : this._firstChild;
    while (_loc4_) {
      if (_loc4_.cachedStartTime >= param3) {
        _loc4_.cachedStartTime += param1;
      }
      _loc4_ = _loc4_.nextNode;
    }
    if (param2) {
      for (_loc5_ of $keys(this._labels)) {
        if (this._labels[_loc5_] >= param3) {
          this._labels[_loc5_] += param1;
        }
      }
    }
    this.setDirtyCache(true);
  }

  killTweensOf(param1: any, param2: boolean = true, param3: any = null): boolean {
    var _loc6_: TweenLite = null;
    var _loc4_: any[] = this.getTweensOf(param1, param2);
    var _loc5_: number = _loc4_.length;
    while (--_loc5_ > -1) {
      _loc6_ = _loc4_[_loc5_];
      if (param3 != null) {
        _loc6_.killVars(param3);
      }
      if (param3 == null || _loc6_.cachedPT1 == null && _loc6_.initted) {
        _loc6_.setEnabled(false, false);
      }
    }
    return Boolean(_loc4_.length > 0);
  }

  invalidate(): void {
    var _loc1_: TweenCore = !!this.gc ? this._endCaps[0] : this._firstChild;
    while (_loc1_) {
      _loc1_.invalidate();
      _loc1_ = _loc1_.nextNode;
    }
  }

  clear(param1: any[] = null): void {
    if (param1 == null) {
      param1 = this.getChildren(false, true, true);
    }
    var _loc2_: number = param1.length;
    while (--_loc2_ > -1) {
      (param1[_loc2_] as TweenCore).setEnabled(false, false);
    }
  }

  setEnabled(param1: boolean, param2: boolean = false): boolean {
    var _loc3_: TweenCore = null;
    if (param1 == this.gc) {
      if (param1) {
        this._firstChild = _loc3_ = this._endCaps[0];
        this._lastChild = this._endCaps[1];
        this._endCaps = [null, null];
      }
      else {
        _loc3_ = this._firstChild;
        this._endCaps = [this._firstChild, this._lastChild];
        this._firstChild = this._lastChild = null;
      }
      while (_loc3_) {
        _loc3_.setEnabled(param1, true);
        _loc3_ = _loc3_.nextNode;
      }
    }
    return super.setEnabled(param1, param2);
  }

  get currentProgress(): number {
    return this.cachedTime / this.duration;
  }

  set currentProgress(param1: number) {
    param1 = +param1;
    this.setTotalTime(this.duration * param1, false);
  }

  get duration(): number {
    var _loc1_: number = NaN;
    if (this.cacheIsDirty) {
      _loc1_ = this.totalDuration;
    }
    return this.cachedDuration;
  }

  set duration(param1: number) {
    param1 = +param1;
    if (this.duration != 0 && param1 != 0) {
      this.timeScale = this.duration / param1;
    }
  }

  get totalDuration(): number {
    var _loc1_: number = NaN;
    var _loc2_: number = NaN;
    var _loc3_: TweenCore = null;
    var _loc4_: number = NaN;
    var _loc5_: TweenCore = null;
    if (this.cacheIsDirty) {
      _loc1_ = 0;
      _loc3_ = !!this.gc ? this._endCaps[0] : this._firstChild;
      _loc4_ = -Infinity;
      while (_loc3_) {
        _loc5_ = _loc3_.nextNode;
        if (_loc3_.cachedStartTime < _loc4_) {
          this.insert(_loc3_, _loc3_.cachedStartTime - _loc3_.delay);
          _loc4_ = _loc3_.prevNode.cachedStartTime;
        }
        else {
          _loc4_ = _loc3_.cachedStartTime;
        }
        if (_loc3_.cachedStartTime < 0) {
          _loc1_ -= _loc3_.cachedStartTime;
          this.shiftChildren(-_loc3_.cachedStartTime, false, -9999999999);
        }
        _loc2_ = _loc3_.cachedStartTime + _loc3_.totalDuration / _loc3_.cachedTimeScale;
        if (_loc2_ > _loc1_) {
          _loc1_ = _loc2_;
        }
        _loc3_ = _loc5_;
      }
      this.cachedDuration = this.cachedTotalDuration = _loc1_;
      this.cacheIsDirty = false;
    }
    return this.cachedTotalDuration;
  }

  set totalDuration(param1: number) {
    param1 = +param1;
    if (this.totalDuration != 0 && param1 != 0) {
      this.timeScale = this.totalDuration / param1;
    }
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

  get useFrames(): boolean {
    var _loc1_: SimpleTimeline = this.timeline;
    while (_loc1_.timeline) {
      _loc1_ = _loc1_.timeline;
    }
    return Boolean(_loc1_ == TweenLite.rootFramesTimeline);
  }

  get rawTime(): number {
    if (this.cachedTotalTime != 0 && this.cachedTotalTime != this.cachedTotalDuration) {
      return this.cachedTotalTime;
    }
    return (this.timeline.rawTime - this.cachedStartTime) * this.cachedTimeScale;
  }

}
$class(TimelineLite, "com.greensock.TimelineLite", {
  fields(this: TimelineLite) {
    this._labels ??= null;
    this._endCaps ??= null;
  },
  describe: "a:currentProgress:Number:readwrite;a:duration:Number:readwrite;a:totalDuration:Number:readwrite;a:timeScale:Number:readwrite;a:useFrames:Boolean:readonly;a:rawTime:Number:readonly",
});
$statics(TimelineLite, ["_overwriteMode"], () => {
  TimelineLite._overwriteMode = !!OverwriteManager.enabled ? int(int(OverwriteManager.mode)) : int(int(OverwriteManager.init(2)));
});
