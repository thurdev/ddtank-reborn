// Gerado de `com/greensock/core/TweenCore.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is } from "@ddt/flash/as3";
import { TweenLite } from "../TweenLite";
import { $late, $cls } from "@ddt/flash/as3";
// referências resolvidas depois que todos os módulos carregam (ciclo de import)
import type * as $lazy_SimpleTimeline from "./SimpleTimeline";
let SimpleTimeline!: typeof $lazy_SimpleTimeline.SimpleTimeline; type SimpleTimeline = $lazy_SimpleTimeline.SimpleTimeline;
$late(() => { SimpleTimeline = $cls("com.greensock.core.SimpleTimeline"); });

export class TweenCore {
  declare _delay: number;
  declare _hasUpdate: boolean;
  declare _rawPrevTime: number;
  declare vars: any;
  declare active: boolean;
  declare gc: boolean;
  declare initted: boolean;
  declare timeline: SimpleTimeline;
  declare cachedStartTime: number;
  declare cachedTime: number;
  declare cachedTotalTime: number;
  declare cachedDuration: number;
  declare cachedTotalDuration: number;
  declare cachedTimeScale: number;
  declare cachedPauseTime: number;
  declare cachedReversed: boolean;
  declare nextNode: TweenCore;
  declare prevNode: TweenCore;
  declare cachedOrphan: boolean;
  declare cacheIsDirty: boolean;
  declare cachedPaused: boolean;
  declare data: any;

  static readonly version: number = 1.64;
  static _classInitted: boolean = false;

  constructor(param1: number = 0, param2: any = null) {
    param1 = +param1;
    $init(this);
    this.vars = param2 != null ? param2 : {};
    if (this.vars.isGSVars) {
      this.vars = this.vars.vars;
    }
    this.cachedDuration = this.cachedTotalDuration = param1;
    this._delay = !!Boolean(this.vars.delay) ? Number(Number(Number(this.vars.delay))) : Number(Number(0));
    this.cachedTimeScale = !!Boolean(this.vars.timeScale) ? Number(Number(Number(this.vars.timeScale))) : Number(Number(1));
    this.active = Boolean(param1 == 0 && this._delay == 0 && this.vars.immediateRender != false);
    this.cachedTotalTime = this.cachedTime = 0;
    this.data = this.vars.data;
    if (!TweenCore._classInitted) {
      if (!isNaN(TweenLite.rootFrame)) {
        return;
      }
      TweenLite.initClass();
      TweenCore._classInitted = true;
    }
    var _loc3_: SimpleTimeline = $is(this.vars.timeline, SimpleTimeline) ? this.vars.timeline : (!!Boolean(this.vars.useFrames) ? TweenLite.rootFramesTimeline : TweenLite.rootTimeline);
    _loc3_.insert(this, _loc3_.cachedTotalTime);
    if (this.vars.reversed) {
      this.cachedReversed = true;
    }
    if (this.vars.paused) {
      this.paused = true;
    }
  }

  play(): void {
    this.reversed = false;
    this.paused = false;
  }

  pause(): void {
    this.paused = true;
  }

  resume(): void {
    this.paused = false;
  }

  restart(param1: boolean = false, param2: boolean = true): void {
    this.reversed = false;
    this.paused = false;
    this.setTotalTime(!!param1 ? Number(Number(-this._delay)) : Number(Number(0)), param2);
  }

  reverse(param1: boolean = true): void {
    this.reversed = true;
    if (param1) {
      this.paused = false;
    }
    else if (this.gc) {
      this.setEnabled(true, false);
    }
  }

  renderTime(param1: number, param2: boolean = false, param3: boolean = false): void {
    param1 = +param1;
  }

  complete(param1: boolean = false, param2: boolean = false): void {
    if (!param1) {
      this.renderTime(this.totalDuration, param2, false);
      return;
    }
    if (this.timeline.autoRemoveChildren) {
      this.setEnabled(false, false);
    }
    else {
      this.active = false;
    }
    if (!param2) {
      if (this.vars.onComplete && this.cachedTotalTime >= this.cachedTotalDuration && !this.cachedReversed) {
        this.vars.onComplete.apply(null, this.vars.onCompleteParams);
      }
      else if (this.cachedReversed && this.cachedTotalTime == 0 && this.vars.onReverseComplete) {
        this.vars.onReverseComplete.apply(null, this.vars.onReverseCompleteParams);
      }
    }
  }

  invalidate(): void {
  }

  setEnabled(param1: boolean, param2: boolean = false): boolean {
    this.gc = !param1;
    if (param1) {
      this.active = Boolean(!this.cachedPaused && this.cachedTotalTime > 0 && this.cachedTotalTime < this.cachedTotalDuration);
      if (!param2 && this.cachedOrphan) {
        this.timeline.insert(this, this.cachedStartTime - this._delay);
      }
    }
    else {
      this.active = false;
      if (!param2 && !this.cachedOrphan) {
        this.timeline.remove(this, true);
      }
    }
    return false;
  }

  kill(): void {
    this.setEnabled(false, false);
  }

  setDirtyCache(param1: boolean = true): void {
    var _loc2_: TweenCore = !!param1 ? this : this.timeline;
    while (_loc2_) {
      _loc2_.cacheIsDirty = true;
      _loc2_ = _loc2_.timeline;
    }
  }

  setTotalTime(param1: number, param2: boolean = false): void {
    param1 = +param1;
    var _loc3_: number = NaN;
    var _loc4_: number = NaN;
    if (this.timeline) {
      _loc3_ = !!this.cachedPaused ? Number(Number(this.cachedPauseTime)) : Number(Number(this.timeline.cachedTotalTime));
      if (this.cachedReversed) {
        _loc4_ = !!this.cacheIsDirty ? Number(Number(this.totalDuration)) : Number(Number(this.cachedTotalDuration));
        this.cachedStartTime = _loc3_ - (_loc4_ - param1) / this.cachedTimeScale;
      }
      else {
        this.cachedStartTime = _loc3_ - param1 / this.cachedTimeScale;
      }
      if (!this.timeline.cacheIsDirty) {
        this.setDirtyCache(false);
      }
      if (this.cachedTotalTime != param1) {
        this.renderTime(param1, param2, false);
      }
    }
  }

  get delay(): number {
    return this._delay;
  }

  set delay(param1: number) {
    param1 = +param1;
    this.startTime += param1 - this._delay;
    this._delay = param1;
  }

  get duration(): number {
    return this.cachedDuration;
  }

  set duration(param1: number) {
    param1 = +param1;
    var _loc2_: number = param1 / this.cachedDuration;
    this.cachedDuration = this.cachedTotalDuration = param1;
    if (this.active && !this.cachedPaused && param1 != 0) {
      this.setTotalTime(this.cachedTotalTime * _loc2_, true);
    }
    this.setDirtyCache(false);
  }

  get totalDuration(): number {
    return this.cachedTotalDuration;
  }

  set totalDuration(param1: number) {
    param1 = +param1;
    this.duration = param1;
  }

  get currentTime(): number {
    return this.cachedTime;
  }

  set currentTime(param1: number) {
    param1 = +param1;
    this.setTotalTime(param1, false);
  }

  get totalTime(): number {
    return this.cachedTotalTime;
  }

  set totalTime(param1: number) {
    param1 = +param1;
    this.setTotalTime(param1, false);
  }

  get startTime(): number {
    return this.cachedStartTime;
  }

  set startTime(param1: number) {
    param1 = +param1;
    if (this.timeline != null && (param1 != this.cachedStartTime || this.gc)) {
      this.timeline.insert(this, param1 - this._delay);
    }
    else {
      this.cachedStartTime = param1;
    }
  }

  get reversed(): boolean {
    return this.cachedReversed;
  }

  set reversed(param1: boolean) {
    if (param1 != this.cachedReversed) {
      this.cachedReversed = param1;
      this.setTotalTime(this.cachedTotalTime, true);
    }
  }

  get paused(): boolean {
    return this.cachedPaused;
  }

  set paused(param1: boolean) {
    if (param1 != this.cachedPaused && this.timeline) {
      if (param1) {
        this.cachedPauseTime = this.timeline.rawTime;
      }
      else {
        this.cachedStartTime += this.timeline.rawTime - this.cachedPauseTime;
        this.cachedPauseTime = NaN;
        this.setDirtyCache(false);
      }
      this.cachedPaused = param1;
      this.active = Boolean(!this.cachedPaused && this.cachedTotalTime > 0 && this.cachedTotalTime < this.cachedTotalDuration);
    }
    if (!param1 && this.gc) {
      this.setTotalTime(this.cachedTotalTime, false);
      this.setEnabled(true, false);
    }
  }

}
$class(TweenCore, "com.greensock.core.TweenCore", {
  fields(this: TweenCore) {
    this._delay ??= NaN;
    this._hasUpdate ??= false;
    this._rawPrevTime = -1;
    this.vars ??= null;
    this.active ??= false;
    this.gc ??= false;
    this.initted ??= false;
    this.timeline ??= null;
    this.cachedStartTime ??= NaN;
    this.cachedTime ??= NaN;
    this.cachedTotalTime ??= NaN;
    this.cachedDuration ??= NaN;
    this.cachedTotalDuration ??= NaN;
    this.cachedTimeScale ??= NaN;
    this.cachedPauseTime ??= NaN;
    this.cachedReversed ??= false;
    this.nextNode ??= null;
    this.prevNode ??= null;
    this.cachedOrphan ??= false;
    this.cacheIsDirty ??= false;
    this.cachedPaused ??= false;
    this.data ??= undefined;
  },
  describe: "v:vars:Object;v:active:Boolean;v:gc:Boolean;v:initted:Boolean;v:timeline:com.greensock.core::SimpleTimeline;v:cachedStartTime:Number;v:cachedTime:Number;v:cachedTotalTime:Number;v:cachedDuration:Number;v:cachedTotalDuration:Number;v:cachedTimeScale:Number;v:cachedPauseTime:Number;v:cachedReversed:Boolean;v:nextNode:com.greensock.core::TweenCore;v:prevNode:com.greensock.core::TweenCore;v:cachedOrphan:Boolean;v:cacheIsDirty:Boolean;v:cachedPaused:Boolean;v:data:*;a:delay:Number:readwrite;a:duration:Number:readwrite;a:totalDuration:Number:readwrite;a:currentTime:Number:readwrite;a:totalTime:Number:readwrite;a:startTime:Number:readwrite;a:reversed:Boolean:readwrite;a:paused:Boolean:readwrite",
});
