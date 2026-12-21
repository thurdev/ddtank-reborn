// Gerado de `com/greensock/plugins/TweenPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $in, $init, $m, $typeof, Class } from "@ddt/flash/as3";
import { TweenLite } from "../TweenLite";
import { PropTween } from "../core/PropTween";

export class TweenPlugin {
  declare propName: string;
  declare overwriteProps: any[];
  declare round: boolean;
  declare priority: number;
  declare activeDisable: boolean;
  declare onInitAllProps: Function;
  declare onComplete: Function;
  declare onEnable: Function;
  declare onDisable: Function;
  declare _tweens: any[];
  declare _changeFactor: number;

  static readonly VERSION: number = 1.4;
  static readonly API: number = 1;

  constructor() {
    $init(this);
  }

  static onTweenEvent(param1: string, param2: TweenLite): boolean {
    var _loc4_: boolean = false;
    var _loc5_: any[] = null;
    var _loc6_: number = 0;
    var _loc3_: PropTween = param2.cachedPT1;
    if (param1 == "onInitAllProps") {
      _loc5_ = [];
      _loc6_ = 0;
      while (_loc3_) {
        var _loc7_: any = _loc6_++;
        _loc5_[_loc7_] = _loc3_;
        _loc3_ = _loc3_.nextNode;
      }
      _loc5_.sortOn("priority", Array.NUMERIC | Array.DESCENDING);
      while (--_loc6_ > -1) {
        (_loc5_[_loc6_] as PropTween).nextNode = _loc5_[_loc6_ + 1];
        (_loc5_[_loc6_] as PropTween).prevNode = _loc5_[_loc6_ - 1];
      }
      _loc3_ = param2.cachedPT1 = _loc5_[0];
    }
    while (_loc3_) {
      if (_loc3_.isPlugin && _loc3_.target[param1]) {
        if (_loc3_.target.activeDisable) {
          _loc4_ = true;
        }
        _loc3_.target[param1]();
      }
      _loc3_ = _loc3_.nextNode;
    }
    return _loc4_;
  }

  static activate(param1: any[]): boolean {
    var _loc3_: any = null;
    TweenLite.onPluginEvent = $m(TweenPlugin, "onTweenEvent");
    var _loc2_: number = param1.length;
    while (_loc2_--) {
      if (param1[_loc2_].hasOwnProperty("API")) {
        _loc3_ = new (($as(param1[_loc2_], "Class")))();
        $dset(TweenLite.plugins, _loc3_.propName, param1[_loc2_]);
      }
    }
    return true;
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    this.addTween(param1, this.propName, param1[this.propName], param2, this.propName);
    return true;
  }

  addTween(param1: any, param2: string, param3: number, param4: any, param5: string = null): void {
    param3 = +param3;
    var _loc6_: number = NaN;
    if (param4 != null) {
      _loc6_ = $typeof(param4) == "number" ? Number(Number(Number(param4) - param3)) : Number(Number(Number(param4)));
      if (_loc6_ != 0) {
        this._tweens[this._tweens.length] = new PropTween(param1, param2, param3, _loc6_, param5 || param2, false);
      }
    }
  }

  updateTweens(param1: number): void {
    param1 = +param1;
    var _loc3_: PropTween = null;
    var _loc4_: number = NaN;
    var _loc2_: number = this._tweens.length;
    if (this.round) {
      while (--_loc2_ > -1) {
        _loc3_ = this._tweens[_loc2_];
        _loc4_ = _loc3_.start + _loc3_.change * param1;
        if (_loc4_ > 0) {
          $dset(_loc3_.target, _loc3_.property, _loc4_ + 0.5 >> 0);
        }
        else {
          $dset(_loc3_.target, _loc3_.property, _loc4_ - 0.5 >> 0);
        }
      }
    }
    else {
      while (--_loc2_ > -1) {
        _loc3_ = this._tweens[_loc2_];
        $dset(_loc3_.target, _loc3_.property, _loc3_.start + _loc3_.change * param1);
      }
    }
  }

  get changeFactor(): number {
    return this._changeFactor;
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    this.updateTweens(param1);
    this._changeFactor = param1;
  }

  killProps(param1: any): void {
    var _loc2_: number = this.overwriteProps.length;
    while (--_loc2_ > -1) {
      if ($in(this.overwriteProps[_loc2_], param1)) {
        this.overwriteProps.splice(_loc2_, 1);
      }
    }
    _loc2_ = this._tweens.length;
    while (--_loc2_ > -1) {
      if ($in((this._tweens[_loc2_] as PropTween).name, param1)) {
        this._tweens.splice(_loc2_, 1);
      }
    }
  }

}
$class(TweenPlugin, "com.greensock.plugins.TweenPlugin", {
  fields(this: TweenPlugin) {
    this.propName ??= null;
    this.overwriteProps ??= null;
    this.round ??= false;
    this.priority = 0;
    this.activeDisable ??= false;
    this.onInitAllProps ??= null;
    this.onComplete ??= null;
    this.onEnable ??= null;
    this.onDisable ??= null;
    this._tweens ??= null;
    this._changeFactor = 0;
    this._tweens = [];
  },
  describe: "v:propName:String;v:overwriteProps:Array;v:round:Boolean;v:priority:int;v:activeDisable:Boolean;v:onInitAllProps:Function;v:onComplete:Function;v:onEnable:Function;v:onDisable:Function;a:changeFactor:Number:readwrite",
});
