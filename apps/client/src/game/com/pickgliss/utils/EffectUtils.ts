// Gerado de `com/pickgliss/utils/EffectUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EffectColorType } from "../effect/EffectColorType";
import { GradientGlowFilter } from "@ddt/flash/filters/GradientGlowFilter";
import { ColorTransform } from "@ddt/flash/geom/ColorTransform";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BitmapData } from "@ddt/flash/display/BitmapData";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class EffectUtils {
  constructor() {
    $init(this);
  }

  static imageGlower(param1: DisplayObject, param2: number, param3: number, param4: number, param5: string): void {
    param2 = +param2; param3 = +param3; param4 = +param4;
    var _loc8_: any[] = null;
    if (param5 == EffectColorType.YELLOW) {
      _loc8_ = [16754176, 16754176, 16754176, 16754176];
    }
    if (param5 == EffectColorType.GOLD) {
      _loc8_ = [6684672, 16737792, 16755200, 16777164];
    }
    if (param5 == EffectColorType.BLUE) {
      _loc8_ = [13209, 13209, 39423, 10079487];
    }
    if (param5 == EffectColorType.GREEN) {
      _loc8_ = [26112, 3381504, 10092288, 16777164];
    }
    if (param5 == EffectColorType.OCEAN) {
      _loc8_ = [13107, 3368550, 10079436, 13434879];
    }
    if (param5 == EffectColorType.AQUA) {
      _loc8_ = [13107, 26214, 52428, 65535];
    }
    if (param5 == EffectColorType.ICE) {
      _loc8_ = [13158, 3368601, 6724044, 10079487];
    }
    if (param5 == EffectColorType.SPARK) {
      _loc8_ = [102, 26265, 3394815, 13434879];
    }
    if (param5 == EffectColorType.SILVER) {
      _loc8_ = [3355443, 6710886, 12303291, 16777215];
    }
    if (param5 == EffectColorType.NEON) {
      _loc8_ = [3355596, 6697932, 10066431, 13421823];
    }
    var _loc9_: any[] = [0, 1, 1, 1];
    var _loc10_: any[] = [0, 63, 126, 255];
    var _loc11_: number = param3;
    var _loc12_: number = param3;
    var _loc13_: number = param2;
    param4 = param4;
    var _loc16_: GradientGlowFilter = new GradientGlowFilter(0, 45, _loc8_, _loc9_, _loc10_, _loc11_, _loc12_, _loc13_, param4, "outer", false);
    var _loc17_: any[] = new Array();
    _loc17_.push(_loc16_);
    param1.filters = _loc17_;
  }

  static imageShiner(param1: DisplayObject, param2: number): void {
    param2 = +param2;
    var _loc3_: ColorTransform = new ColorTransform();
    var _loc4_: number = param2;
    _loc3_.redOffset = _loc4_;
    _loc3_.redMultiplier = _loc4_ / 100 + 1;
    _loc3_.greenOffset = _loc4_;
    _loc3_.greenMultiplier = _loc4_ / 100 + 1;
    _loc3_.blueOffset = _loc4_;
    _loc3_.blueMultiplier = _loc4_ / 100 + 1;
    param1.transform.colorTransform = _loc3_;
  }

  static creatMcToBitmap(param1: DisplayObject, param2: number): Bitmap {
    param2 >>>= 0;
    var _loc3_: BitmapData = new BitmapData(param1.width, param1.height, true, param2);
    _loc3_.draw(param1);
    return new Bitmap(_loc3_);
  }

  static toRadian(param1: number): number {
    param1 = +param1;
    return Math.PI / 180 * param1;
  }

}
$class(EffectUtils, "com.pickgliss.utils.EffectUtils");
