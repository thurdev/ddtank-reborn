// Gerado de `com/greensock/plugins/RoundPropsPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $m } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import type { TweenLite } from "../TweenLite";
import type { PropTween } from "../core/PropTween";

export class RoundPropsPlugin extends TweenPlugin {
  declare _tween: TweenLite;

  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "roundProps";
    this.overwriteProps = ["roundProps"];
    this.round = true;
    this.priority = -1;
    this.onInitAllProps = $m(this, "_initAllProps");
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    this._tween = param3;
    this.overwriteProps = this.overwriteProps.concat($as(param2, "Array"));
    return true;
  }

  _initAllProps(): void {
    var _loc1_: string = null;
    var _loc2_: string = null;
    var _loc4_: PropTween = null;
    var _loc3_: any[] = this._tween.vars.roundProps;
    var _loc5_: number = _loc3_.length;
    while (--_loc5_ > -1) {
      _loc1_ = _loc3_[_loc5_];
      _loc4_ = this._tween.cachedPT1;
      while (_loc4_) {
        if (_loc4_.name == _loc1_) {
          if (_loc4_.isPlugin) {
            _loc4_.target.round = true;
          }
          else {
            this.add(_loc4_.target, _loc1_, _loc4_.start, _loc4_.change);
            this._removePropTween(_loc4_);
            $dset(this._tween.propTweenLookup, _loc1_, this._tween.propTweenLookup.roundProps);
          }
        }
        else if (_loc4_.isPlugin && _loc4_.name == "_MULTIPLE_" && !_loc4_.target.round) {
          _loc2_ = " " + _loc4_.target.overwriteProps.join(" ") + " ";
          if (_loc2_.indexOf(" " + _loc1_ + " ") != -1) {
            _loc4_.target.round = true;
          }
        }
        _loc4_ = _loc4_.nextNode;
      }
    }
  }

  _removePropTween(param1: PropTween): void {
    if (param1.nextNode) {
      param1.nextNode.prevNode = param1.prevNode;
    }
    if (param1.prevNode) {
      param1.prevNode.nextNode = param1.nextNode;
    }
    else if (this._tween.cachedPT1 == param1) {
      this._tween.cachedPT1 = param1.nextNode;
    }
    if (param1.isPlugin && param1.target.onDisable) {
      param1.target.onDisable();
    }
  }

  add(param1: any, param2: string, param3: number, param4: number): void {
    param3 = +param3; param4 = +param4;
    this.addTween(param1, param2, param3, param3 + param4, param2);
    this.overwriteProps[this.overwriteProps.length] = param2;
  }

}
$class(RoundPropsPlugin, "com.greensock.plugins.RoundPropsPlugin", {
  fields(this: RoundPropsPlugin) {
    this._tween ??= null;
  },
});
