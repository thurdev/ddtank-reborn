// Gerado de `com/greensock/plugins/VisiblePlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import type { TweenLite } from "../TweenLite";

export class VisiblePlugin extends TweenPlugin {
  declare _target: any;
  declare _tween: TweenLite;
  declare _visible: boolean;
  declare _initVal: boolean;

  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "visible";
    this.overwriteProps = ["visible"];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    this._target = param1;
    this._tween = param3;
    this._initVal = this._target.visible;
    this._visible = Boolean(param2);
    return true;
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    if (param1 == 1 && (this._tween.cachedDuration == this._tween.cachedTime || this._tween.cachedTime == 0)) {
      this._target.visible = this._visible;
    }
    else {
      this._target.visible = this._initVal;
    }
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(VisiblePlugin, "com.greensock.plugins.VisiblePlugin", {
  fields(this: VisiblePlugin) {
    this._target ??= null;
    this._tween ??= null;
    this._visible ??= false;
    this._initVal ??= false;
  },
  describe: "a:changeFactor:Number:writeonly",
});
