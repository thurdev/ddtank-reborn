// Gerado de `com/greensock/plugins/ShortRotationPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $keys, $typeof } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import type { TweenLite } from "../TweenLite";

export class ShortRotationPlugin extends TweenPlugin {
  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "shortRotation";
    this.overwriteProps = [];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    var _loc4_: any = null;
    if ($typeof(param2) == "number") {
      return false;
    }
    for (_loc4_ of $keys(param2)) {
      this.initRotation(param1, _loc4_, param1[_loc4_], $typeof(param2[_loc4_]) == "number" ? Number(Number(Number(param2[_loc4_]))) : Number(Number(param1[_loc4_] + Number(param2[_loc4_]))));
    }
    return true;
  }

  initRotation(param1: any, param2: string, param3: number, param4: number): void {
    param3 = +param3; param4 = +param4;
    var _loc5_: number = (param4 - param3) % 360;
    if (_loc5_ != _loc5_ % 180) {
      _loc5_ = _loc5_ < 0 ? Number(Number(_loc5_ + 360)) : Number(Number(_loc5_ - 360));
    }
    this.addTween(param1, param2, param3, param3 + _loc5_, param2);
    this.overwriteProps[this.overwriteProps.length] = param2;
  }

}
$class(ShortRotationPlugin, "com.greensock.plugins.ShortRotationPlugin");
