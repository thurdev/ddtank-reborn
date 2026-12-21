// Gerado de `com/greensock/plugins/AutoAlphaPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $in } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import type { TweenLite } from "../TweenLite";

export class AutoAlphaPlugin extends TweenPlugin {
  declare _target: any;
  declare _ignoreVisible: boolean;

  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "autoAlpha";
    this.overwriteProps = ["alpha", "visible"];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    this._target = param1;
    this.addTween(param1, "alpha", param1.alpha, param2, "alpha");
    return true;
  }

  killProps(param1: any): void {
    super.killProps(param1);
    this._ignoreVisible = Boolean($in("visible", param1));
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    this.updateTweens(param1);
    if (!this._ignoreVisible) {
      this._target.visible = Boolean(this._target.alpha != 0);
    }
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(AutoAlphaPlugin, "com.greensock.plugins.AutoAlphaPlugin", {
  fields(this: AutoAlphaPlugin) {
    this._target ??= null;
    this._ignoreVisible ??= false;
  },
  describe: "a:changeFactor:Number:writeonly",
});
