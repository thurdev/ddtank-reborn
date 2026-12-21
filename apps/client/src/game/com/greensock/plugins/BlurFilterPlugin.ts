// Gerado de `com/greensock/plugins/BlurFilterPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { FilterPlugin } from "./FilterPlugin";
import { BlurFilter } from "@ddt/flash/filters/BlurFilter";
import type { TweenLite } from "../TweenLite";

export class BlurFilterPlugin extends FilterPlugin {
  static readonly API: number = 1;
  static _propNames: any[] = ["blurX", "blurY", "quality"];

  constructor() {
    super();
    this.propName = "blurFilter";
    this.overwriteProps = ["blurFilter"];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    this._target = param1;
    this._type = BlurFilter;
    this.initFilter(param2, new BlurFilter(0, 0, int(int(param2.quality)) || int(int(2))), BlurFilterPlugin._propNames);
    return true;
  }

}
$class(BlurFilterPlugin, "com.greensock.plugins.BlurFilterPlugin");
