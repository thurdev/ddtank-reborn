// Gerado de `com/greensock/TweenLite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $each, $in, $is, $keys, $m, $statics, $typeof, Class, int } from "@ddt/flash/as3";
import { TweenCore } from "./core/TweenCore";
import { PropTween } from "./core/PropTween";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { SimpleTimeline } from "./core/SimpleTimeline";
import { Shape } from "@ddt/flash/display/Shape";
import { getTimer } from "@ddt/flash/utils/functions";
import { Event } from "@ddt/flash/events/Event";

export class TweenLite extends TweenCore {
  declare target: any;
  declare propTweenLookup: any;
  declare ratio: number;
  declare cachedPT1: PropTween;
  declare _ease: Function;
  declare _overwrite: number;
  declare _overwrittenProps: any;
  declare _hasPlugins: boolean;
  declare _notifyPluginsOfEnabled: boolean;

  static readonly version: number = 11.62;
  declare static plugins: any;
  declare static fastEaseLookup: Dictionary;
  static onPluginEvent: Function = null;
  declare static killDelayedCallsTo: Function;
  declare static defaultEase: Function;
  static overwriteManager: any = null;
  static rootFrame: number = NaN;
  static rootTimeline: SimpleTimeline = null;
  static rootFramesTimeline: SimpleTimeline = null;
  declare static masterList: Dictionary;
  declare static _shape: Shape;
  declare static _reservedProps: any;

  constructor(param1: any, param2: number, param3: any) {
    param2 = +param2;
    var _loc5_: TweenLite = null;
    super(param2, param3);
    if (param1 == null) {
      throw new Error("Cannot tween a null object.");
    }
    this.target = param1;
    if ($is(this.target, TweenCore) && this.vars.timeScale) {
      this.cachedTimeScale = 1;
    }
    this.propTweenLookup = {};
    this._ease = TweenLite.defaultEase;
    this._overwrite = Number(param3.overwrite) <= -1 || !TweenLite.overwriteManager.enabled && param3.overwrite > 1 ? int(int(TweenLite.overwriteManager.mode)) : int(int(int(param3.overwrite)));
    var _loc4_: any[] = TweenLite.masterList.get(param1);
    if (!_loc4_) {
      TweenLite.masterList.set(param1, [this]);
    }
    else if (this._overwrite == 1) {
      for (_loc5_ of $each(_loc4_)) {
        if (!_loc5_.gc) {
          _loc5_.setEnabled(false, false);
        }
      }
      TweenLite.masterList.set(param1, [this]);
    }
    else {
      _loc4_[_loc4_.length] = this;
    }
    if (this.active || this.vars.immediateRender) {
      this.renderTime(0, false, true);
    }
  }

  static initClass(): void {
    TweenLite.rootFrame = 0;
    TweenLite.rootTimeline = new SimpleTimeline(null);
    TweenLite.rootFramesTimeline = new SimpleTimeline(null);
    TweenLite.rootTimeline.cachedStartTime = getTimer() * 0.001;
    TweenLite.rootFramesTimeline.cachedStartTime = TweenLite.rootFrame;
    TweenLite.rootTimeline.autoRemoveChildren = true;
    TweenLite.rootFramesTimeline.autoRemoveChildren = true;
    TweenLite._shape.addEventListener(Event.ENTER_FRAME, $m(TweenLite, "updateAll"), false, 0, true);
    if (TweenLite.overwriteManager == null) {
      TweenLite.overwriteManager = { "mode": 1, "enabled": false };
    }
  }

  static to(param1: any, param2: number, param3: any): TweenLite {
    param2 = +param2;
    return new TweenLite(param1, param2, param3);
  }

  static from(param1: any, param2: number, param3: any): TweenLite {
    param2 = +param2;
    param3.runBackwards = true;
    if (!($in("immediateRender", param3))) {
      param3.immediateRender = true;
    }
    return new TweenLite(param1, param2, param3);
  }

  static delayedCall(param1: number, param2: Function, param3: any[] = null, param4: boolean = false): TweenLite {
    param1 = +param1;
    return new TweenLite(param2, 0, { "delay": param1, "onComplete": param2, "onCompleteParams": param3, "immediateRender": false, "useFrames": param4, "overwrite": 0 });
  }

  static updateAll(param1: Event = null): void {
    var _loc2_: Dictionary = null;
    var _loc3_: any = null;
    var _loc4_: any[] = null;
    var _loc5_: number = 0;
    TweenLite.rootTimeline.renderTime((getTimer() * 0.001 - TweenLite.rootTimeline.cachedStartTime) * TweenLite.rootTimeline.cachedTimeScale, false, false);
    TweenLite.rootFrame += 1;
    TweenLite.rootFramesTimeline.renderTime((TweenLite.rootFrame - TweenLite.rootFramesTimeline.cachedStartTime) * TweenLite.rootFramesTimeline.cachedTimeScale, false, false);
    if (!(TweenLite.rootFrame % 60)) {
      _loc2_ = TweenLite.masterList;
      for (_loc3_ of $keys(_loc2_)) {
        _loc4_ = _loc2_.get(_loc3_);
        _loc5_ = _loc4_.length;
        while (--_loc5_ > -1) {
          if ((_loc4_[_loc5_] as TweenLite).gc) {
            _loc4_.splice(_loc5_, 1);
          }
        }
        if (_loc4_.length == 0) {
          _loc2_.delete(_loc3_);
        }
      }
    }
  }

  static killTweensOf(param1: any, param2: boolean = false, param3: any = null): void {
    var _loc4_: any[] = null;
    var _loc5_: number = 0;
    var _loc6_: TweenLite = null;
    if (TweenLite.masterList.has(param1)) {
      _loc4_ = TweenLite.masterList.get(param1);
      _loc5_ = _loc4_.length;
      while (--_loc5_ > -1) {
        _loc6_ = _loc4_[_loc5_];
        if (!_loc6_.gc) {
          if (param2) {
            _loc6_.complete(false, false);
          }
          if (param3 != null) {
            _loc6_.killVars(param3);
          }
          if (param3 == null || _loc6_.cachedPT1 == null && _loc6_.initted) {
            _loc6_.setEnabled(false, false);
          }
        }
      }
      if (param3 == null) {
        TweenLite.masterList.delete(param1);
      }
    }
  }

  static easeOut(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return 1 - (param1 = 1 - param1 / param4) * param1;
  }

  init(): void {
    var _loc1_: any = null;
    var _loc2_: number = 0;
    var _loc3_: any = undefined;
    var _loc4_: boolean = false;
    var _loc5_: any[] = null;
    var _loc6_: PropTween = null;
    if (this.vars.onInit) {
      this.vars.onInit.apply(null, this.vars.onInitParams);
    }
    if ($typeof(this.vars.ease) == "function") {
      this._ease = this.vars.ease;
    }
    if (this.vars.easeParams) {
      this.vars.proxiedEase = this._ease;
      this._ease = $m(this, "easeProxy");
    }
    this.cachedPT1 = null;
    this.propTweenLookup = {};
    for (_loc1_ of $keys(this.vars)) {
      if (!($in(_loc1_, TweenLite._reservedProps) && !(_loc1_ == "timeScale" && $is(this.target, TweenCore)))) {
        if ($in(_loc1_, TweenLite.plugins) && (_loc3_ = new (($as(TweenLite.plugins[_loc1_], "Class")))()).onInitTween(this.target, this.vars[_loc1_], this)) {
          this.cachedPT1 = new PropTween(_loc3_, "changeFactor", 0, 1, _loc3_.overwriteProps.length == 1 ? _loc3_.overwriteProps[0] : "_MULTIPLE_", true, this.cachedPT1);
          if (this.cachedPT1.name == "_MULTIPLE_") {
            _loc2_ = int(_loc3_.overwriteProps.length);
            while (--_loc2_ > -1) {
              $dset(this.propTweenLookup, _loc3_.overwriteProps[_loc2_], this.cachedPT1);
            }
          }
          else {
            $dset(this.propTweenLookup, this.cachedPT1.name, this.cachedPT1);
          }
          if (_loc3_.priority) {
            this.cachedPT1.priority = int(_loc3_.priority);
            _loc4_ = true;
          }
          if (_loc3_.onDisable || _loc3_.onEnable) {
            this._notifyPluginsOfEnabled = true;
          }
          this._hasPlugins = true;
        }
        else {
          this.cachedPT1 = new PropTween(this.target, _loc1_, Number(this.target[_loc1_]), $typeof(this.vars[_loc1_]) == "number" ? Number(Number(Number(this.vars[_loc1_]) - this.target[_loc1_])) : Number(Number(Number(this.vars[_loc1_]))), _loc1_, false, this.cachedPT1);
          $dset(this.propTweenLookup, _loc1_, this.cachedPT1);
        }
      }
    }
    if (_loc4_) {
      TweenLite.onPluginEvent("onInitAllProps", this);
    }
    if (this.vars.runBackwards) {
      _loc6_ = this.cachedPT1;
      while (_loc6_) {
        _loc6_.start += _loc6_.change;
        _loc6_.change = -_loc6_.change;
        _loc6_ = _loc6_.nextNode;
      }
    }
    this._hasUpdate = Boolean(this.vars.onUpdate != null);
    if (this._overwrittenProps) {
      this.killVars(this._overwrittenProps);
      if (this.cachedPT1 == null) {
        this.setEnabled(false, false);
      }
    }
    if (this._overwrite > 1 && this.cachedPT1 && (_loc5_ = TweenLite.masterList.get(this.target)) && _loc5_.length > 1) {
      if (TweenLite.overwriteManager.manageOverwrites(this, this.propTweenLookup, _loc5_, this._overwrite)) {
        this.init();
      }
    }
    this.initted = true;
  }

  renderTime(param1: number, param2: boolean = false, param3: boolean = false): void {
    param1 = +param1;
    var _loc4_: boolean = false;
    var _loc5_: number = this.cachedTime;
    if (param1 >= this.cachedDuration) {
      this.cachedTotalTime = this.cachedTime = this.cachedDuration;
      this.ratio = 1;
      _loc4_ = true;
      if (this.cachedDuration == 0) {
        if ((param1 == 0 || this._rawPrevTime < 0) && this._rawPrevTime != param1) {
          param3 = true;
        }
        this._rawPrevTime = param1;
      }
    }
    else if (param1 <= 0) {
      this.cachedTotalTime = this.cachedTime = this.ratio = 0;
      if (param1 < 0) {
        this.active = false;
        if (this.cachedDuration == 0) {
          if (this._rawPrevTime >= 0) {
            param3 = true;
            _loc4_ = true;
          }
          this._rawPrevTime = param1;
        }
      }
      if (this.cachedReversed && _loc5_ != 0) {
        _loc4_ = true;
      }
    }
    else {
      this.cachedTotalTime = this.cachedTime = param1;
      this.ratio = Number(this._ease(param1, 0, 1, this.cachedDuration));
    }
    if (this.cachedTime == _loc5_ && !param3) {
      return;
    }
    if (!this.initted) {
      this.init();
      if (!_loc4_ && this.cachedTime) {
        this.ratio = Number(this._ease(this.cachedTime, 0, 1, this.cachedDuration));
      }
    }
    if (!this.active && !this.cachedPaused) {
      this.active = true;
    }
    if (_loc5_ == 0 && this.vars.onStart && (this.cachedTime != 0 || this.cachedDuration == 0) && !param2) {
      this.vars.onStart.apply(null, this.vars.onStartParams);
    }
    var _loc6_: PropTween = this.cachedPT1;
    while (_loc6_) {
      $dset(_loc6_.target, _loc6_.property, _loc6_.start + this.ratio * _loc6_.change);
      _loc6_ = _loc6_.nextNode;
    }
    if (this._hasUpdate && !param2) {
      this.vars.onUpdate.apply(null, this.vars.onUpdateParams);
    }
    if (_loc4_ && !this.gc) {
      if (this._hasPlugins && this.cachedPT1) {
        TweenLite.onPluginEvent("onComplete", this);
      }
      this.complete(true, param2);
    }
  }

  killVars(param1: any, param2: boolean = true): boolean {
    var _loc3_: any = null;
    var _loc4_: PropTween = null;
    var _loc5_: boolean = false;
    if (this._overwrittenProps == null) {
      this._overwrittenProps = {};
    }
    for (_loc3_ of $keys(param1)) {
      if ($in(_loc3_, this.propTweenLookup)) {
        _loc4_ = this.propTweenLookup[_loc3_];
        if (_loc4_.isPlugin && _loc4_.name == "_MULTIPLE_") {
          _loc4_.target.killProps(param1);
          if (_loc4_.target.overwriteProps.length == 0) {
            _loc4_.name = "";
          }
          if (_loc3_ != _loc4_.target.propName || _loc4_.name == "") {
            delete this.propTweenLookup[_loc3_];
          }
        }
        if (_loc4_.name != "_MULTIPLE_") {
          if (_loc4_.nextNode) {
            _loc4_.nextNode.prevNode = _loc4_.prevNode;
          }
          if (_loc4_.prevNode) {
            _loc4_.prevNode.nextNode = _loc4_.nextNode;
          }
          else if (this.cachedPT1 == _loc4_) {
            this.cachedPT1 = _loc4_.nextNode;
          }
          if (_loc4_.isPlugin && _loc4_.target.onDisable) {
            _loc4_.target.onDisable();
            if (_loc4_.target.activeDisable) {
              _loc5_ = true;
            }
          }
          delete this.propTweenLookup[_loc3_];
        }
      }
      if (param2 && param1 != this._overwrittenProps) {
        $dset(this._overwrittenProps, _loc3_, 1);
      }
    }
    return _loc5_;
  }

  invalidate(): void {
    if (this._notifyPluginsOfEnabled && this.cachedPT1) {
      TweenLite.onPluginEvent("onDisable", this);
    }
    this.cachedPT1 = null;
    this._overwrittenProps = null;
    this._hasUpdate = this.initted = this.active = this._notifyPluginsOfEnabled = false;
    this.propTweenLookup = {};
  }

  setEnabled(param1: boolean, param2: boolean = false): boolean {
    var _loc3_: any[] = null;
    if (param1) {
      _loc3_ = TweenLite.masterList.get(this.target);
      if (!_loc3_) {
        TweenLite.masterList.set(this.target, [this]);
      }
      else {
        _loc3_[_loc3_.length] = this;
      }
    }
    super.setEnabled(param1, param2);
    if (this._notifyPluginsOfEnabled && this.cachedPT1) {
      return TweenLite.onPluginEvent(!!param1 ? "onEnable" : "onDisable", this);
    }
    return false;
  }

  easeProxy(param1: number, param2: number, param3: number, param4: number): number {
    param1 = +param1; param2 = +param2; param3 = +param3; param4 = +param4;
    return Number(this.vars.proxiedEase.apply(null, [param1, param2, param3, param4].concat(this.vars.easeParams)));
  }

}
$class(TweenLite, "com.greensock.TweenLite", {
  fields(this: TweenLite) {
    this.target ??= null;
    this.propTweenLookup ??= null;
    this.ratio = 0;
    this.cachedPT1 ??= null;
    this._ease ??= null;
    this._overwrite ??= 0;
    this._overwrittenProps ??= null;
    this._hasPlugins ??= false;
    this._notifyPluginsOfEnabled ??= false;
  },
  describe: "v:target:Object;v:propTweenLookup:Object;v:ratio:Number;v:cachedPT1:com.greensock.core::PropTween",
});
$statics(TweenLite, ["plugins","fastEaseLookup","killDelayedCallsTo","defaultEase","masterList","_shape","_reservedProps"], () => {
  TweenLite.plugins = {};
  TweenLite.fastEaseLookup = new Dictionary(false);
  TweenLite.killDelayedCallsTo = $m(TweenLite, "killTweensOf");
  TweenLite.defaultEase = $m(TweenLite, "easeOut");
  TweenLite.masterList = new Dictionary(false);
  TweenLite._shape = new Shape();
  TweenLite._reservedProps = { "ease": 1, "delay": 1, "overwrite": 1, "onComplete": 1, "onCompleteParams": 1, "useFrames": 1, "runBackwards": 1, "startAt": 1, "onUpdate": 1, "onUpdateParams": 1, "onStart": 1, "onStartParams": 1, "onInit": 1, "onInitParams": 1, "onReverseComplete": 1, "onReverseCompleteParams": 1, "onRepeat": 1, "onRepeatParams": 1, "proxiedEase": 1, "easeParams": 1, "yoyo": 1, "onCompleteListener": 1, "onUpdateListener": 1, "onStartListener": 1, "onReverseCompleteListener": 1, "onRepeatListener": 1, "orientToBezier": 1, "timeScale": 1, "immediateRender": 1, "repeat": 1, "repeatDelay": 1, "timeline": 1, "data": 1, "paused": 1 };
});
