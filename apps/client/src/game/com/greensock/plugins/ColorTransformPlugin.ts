// Gerado de `com/greensock/plugins/ColorTransformPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $is, $keys, int, uint } from "@ddt/flash/as3";
import { TintPlugin } from "./TintPlugin";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { TweenLite } from "../TweenLite";
import type { ColorTransform } from "@ddt/flash/geom/ColorTransform";

export class ColorTransformPlugin extends TintPlugin {
  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "colorTransform";
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    var _loc5_: any = null;
    var _loc6_: number = NaN;
    if (!($is(param1, DisplayObject))) {
      return false;
    }
    var _loc4_: ColorTransform = param1.transform.colorTransform;
    for (_loc5_ of $keys(param2)) {
      if (_loc5_ == "tint" || _loc5_ == "color") {
        if (param2[_loc5_] != null) {
          _loc4_.color = uint(int(param2[_loc5_]));
        }
      }
      else if (!(_loc5_ == "tintAmount" || _loc5_ == "exposure" || _loc5_ == "brightness")) {
        $dset(_loc4_, _loc5_, param2[_loc5_]);
      }
    }
    if (!isNaN(param2.tintAmount)) {
      _loc6_ = param2.tintAmount / (1 - (_loc4_.redMultiplier + _loc4_.greenMultiplier + _loc4_.blueMultiplier) / 3);
      _loc4_.redOffset *= _loc6_;
      _loc4_.greenOffset *= _loc6_;
      _loc4_.blueOffset *= _loc6_;
      _loc4_.redMultiplier = _loc4_.greenMultiplier = _loc4_.blueMultiplier = 1 - param2.tintAmount;
    }
    else if (!isNaN(param2.exposure)) {
      _loc4_.redOffset = _loc4_.greenOffset = _loc4_.blueOffset = 255 * (param2.exposure - 1);
      _loc4_.redMultiplier = _loc4_.greenMultiplier = _loc4_.blueMultiplier = 1;
    }
    else if (!isNaN(param2.brightness)) {
      _loc4_.redOffset = _loc4_.greenOffset = _loc4_.blueOffset = Math.max(0, (param2.brightness - 1) * 255);
      _loc4_.redMultiplier = _loc4_.greenMultiplier = _loc4_.blueMultiplier = 1 - Math.abs(param2.brightness - 1);
    }
    this._ignoreAlpha = Boolean(param3.vars.alpha != undefined && param2.alphaMultiplier == undefined);
    this.init($as(param1, DisplayObject), _loc4_);
    return true;
  }

}
$class(ColorTransformPlugin, "com.greensock.plugins.ColorTransformPlugin");
