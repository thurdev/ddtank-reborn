// Gerado de `com/greensock/plugins/BezierThroughPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is } from "@ddt/flash/as3";
import { BezierPlugin } from "./BezierPlugin";
import type { TweenLite } from "../TweenLite";

export class BezierThroughPlugin extends BezierPlugin {
  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "bezierThrough";
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    if (!($is(param2, "Array"))) {
      return false;
    }
    this.init(param3, $as(param2, "Array"), true);
    return true;
  }

}
$class(BezierThroughPlugin, "com.greensock.plugins.BezierThroughPlugin");
