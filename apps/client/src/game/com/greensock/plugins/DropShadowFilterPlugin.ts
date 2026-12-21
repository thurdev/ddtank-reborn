// Gerado de `com/greensock/plugins/DropShadowFilterPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { FilterPlugin } from "./FilterPlugin";
import { DropShadowFilter } from "@ddt/flash/filters/DropShadowFilter";
import type { TweenLite } from "../TweenLite";

export class DropShadowFilterPlugin extends FilterPlugin {
  static readonly API: number = 1;
  static _propNames: any[] = ["distance", "angle", "color", "alpha", "blurX", "blurY", "strength", "quality", "inner", "knockout", "hideObject"];

  constructor() {
    super();
    this.propName = "dropShadowFilter";
    this.overwriteProps = ["dropShadowFilter"];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    this._target = param1;
    this._type = DropShadowFilter;
    this.initFilter(param2, new DropShadowFilter(0, 45, 0, 0, 0, 0, 1, int(int(param2.quality)) || int(int(2)), param2.inner, param2.knockout, param2.hideObject), DropShadowFilterPlugin._propNames);
    return true;
  }

}
$class(DropShadowFilterPlugin, "com.greensock.plugins.DropShadowFilterPlugin");
