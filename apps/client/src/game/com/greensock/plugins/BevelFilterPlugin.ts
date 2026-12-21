// Gerado de `com/greensock/plugins/BevelFilterPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { FilterPlugin } from "./FilterPlugin";
import { BevelFilter } from "@ddt/flash/filters/BevelFilter";
import type { TweenLite } from "../TweenLite";

export class BevelFilterPlugin extends FilterPlugin {
  static readonly API: number = 1;
  static _propNames: any[] = ["distance", "angle", "highlightColor", "highlightAlpha", "shadowColor", "shadowAlpha", "blurX", "blurY", "strength", "quality"];

  constructor() {
    super();
    this.propName = "bevelFilter";
    this.overwriteProps = ["bevelFilter"];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    this._target = param1;
    this._type = BevelFilter;
    this.initFilter(param2, new BevelFilter(0, 0, 16777215, 0.5, 0, 0.5, 2, 2, 0, int(int(param2.quality)) || int(int(2))), BevelFilterPlugin._propNames);
    return true;
  }

}
$class(BevelFilterPlugin, "com.greensock.plugins.BevelFilterPlugin");
