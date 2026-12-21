// Gerado de `com/greensock/plugins/GlowFilterPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { FilterPlugin } from "./FilterPlugin";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import type { TweenLite } from "../TweenLite";

export class GlowFilterPlugin extends FilterPlugin {
  static readonly API: number = 1;
  static _propNames: any[] = ["color", "alpha", "blurX", "blurY", "strength", "quality", "inner", "knockout"];

  constructor() {
    super();
    this.propName = "glowFilter";
    this.overwriteProps = ["glowFilter"];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    this._target = param1;
    this._type = GlowFilter;
    this.initFilter(param2, new GlowFilter(16777215, 0, 0, 0, Number(Number(param2.strength)) || Number(Number(1)), int(int(param2.quality)) || int(int(2)), param2.inner, param2.knockout), GlowFilterPlugin._propNames);
    return true;
  }

}
$class(GlowFilterPlugin, "com.greensock.plugins.GlowFilterPlugin");
