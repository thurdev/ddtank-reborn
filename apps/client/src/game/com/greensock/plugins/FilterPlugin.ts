// Gerado de `com/greensock/plugins/FilterPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $in, $is, $m, int } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import { BitmapFilter } from "@ddt/flash/filters/BitmapFilter";
import { HexColorsPlugin } from "./HexColorsPlugin";
import { PropTween } from "../core/PropTween";

export class FilterPlugin extends TweenPlugin {
  declare _target: any;
  declare _type: any;
  declare _filter: BitmapFilter;
  declare _index: number;
  declare _remove: boolean;

  static readonly VERSION: number = 2.03;
  static readonly API: number = 1;

  constructor() {
    super();
  }

  initFilter(param1: any, param2: BitmapFilter, param3: any[]): void {
    var _loc5_: string = null;
    var _loc6_: number = 0;
    var _loc7_: HexColorsPlugin = null;
    var _loc4_: any[] = this._target.filters;
    var _loc8_: any = $is(param1, BitmapFilter) ? {} : param1;
    this._index = -1;
    if (_loc8_.index != null) {
      this._index = int(_loc8_.index);
    }
    else {
      _loc6_ = _loc4_.length;
      while (_loc6_--) {
        if ($is(_loc4_[_loc6_], this._type)) {
          this._index = _loc6_;
          break;
        }
      }
    }
    if (this._index == -1 || _loc4_[this._index] == null || _loc8_.addFilter == true) {
      this._index = _loc8_.index != null ? int(int(_loc8_.index)) : int(int(_loc4_.length));
      _loc4_[this._index] = param2;
      this._target.filters = _loc4_;
    }
    this._filter = _loc4_[this._index];
    if (_loc8_.remove == true) {
      this._remove = true;
      this.onComplete = $m(this, "onCompleteTween");
    }
    _loc6_ = param3.length;
    while (_loc6_--) {
      _loc5_ = param3[_loc6_];
      if ($in(_loc5_, param1) && this._filter[_loc5_] != param1[_loc5_]) {
        if (_loc5_ == "color" || _loc5_ == "highlightColor" || _loc5_ == "shadowColor") {
          _loc7_ = new HexColorsPlugin();
          _loc7_.initColor(this._filter, _loc5_, this._filter[_loc5_], param1[_loc5_]);
          this._tweens[this._tweens.length] = new PropTween(_loc7_, "changeFactor", 0, 1, _loc5_, false);
        }
        else if (_loc5_ == "quality" || _loc5_ == "inner" || _loc5_ == "knockout" || _loc5_ == "hideObject") {
          $dset(this._filter, _loc5_, param1[_loc5_]);
        }
        else {
          this.addTween(this._filter, _loc5_, this._filter[_loc5_], param1[_loc5_], _loc5_);
        }
      }
    }
  }

  onCompleteTween(): void {
    var _loc1_: any[] = null;
    var _loc2_: number = 0;
    if (this._remove) {
      _loc1_ = this._target.filters;
      if (!($is(_loc1_[this._index], this._type))) {
        _loc2_ = _loc1_.length;
        while (_loc2_--) {
          if ($is(_loc1_[_loc2_], this._type)) {
            _loc1_.splice(_loc2_, 1);
            break;
          }
        }
      }
      else {
        _loc1_.splice(this._index, 1);
      }
      this._target.filters = _loc1_;
    }
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    var _loc3_: PropTween = null;
    var _loc2_: number = this._tweens.length;
    var _loc4_: any[] = this._target.filters;
    while (_loc2_--) {
      _loc3_ = this._tweens[_loc2_];
      $dset(_loc3_.target, _loc3_.property, _loc3_.start + _loc3_.change * param1);
    }
    if (!($is(_loc4_[this._index], this._type))) {
      _loc2_ = this._index = _loc4_.length;
      while (_loc2_--) {
        if ($is(_loc4_[_loc2_], this._type)) {
          this._index = _loc2_;
          break;
        }
      }
    }
    _loc4_[this._index] = this._filter;
    this._target.filters = _loc4_;
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(FilterPlugin, "com.greensock.plugins.FilterPlugin", {
  fields(this: FilterPlugin) {
    this._target ??= null;
    this._type ??= null;
    this._filter ??= null;
    this._index ??= 0;
    this._remove ??= false;
  },
  describe: "a:changeFactor:Number:writeonly",
});
