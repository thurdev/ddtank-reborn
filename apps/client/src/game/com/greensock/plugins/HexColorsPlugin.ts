// Gerado de `com/greensock/plugins/HexColorsPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $keys, uint } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import type { TweenLite } from "../TweenLite";

export class HexColorsPlugin extends TweenPlugin {
  declare _colors: any[];

  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "hexColors";
    this.overwriteProps = [];
    this._colors = [];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    var _loc4_: any = null;
    for (_loc4_ of $keys(param2)) {
      this.initColor(param1, _loc4_, uint(param1[_loc4_]), uint(param2[_loc4_]));
    }
    return true;
  }

  initColor(param1: any, param2: string, param3: number, param4: number): void {
    param3 >>>= 0; param4 >>>= 0;
    var _loc5_: number = NaN;
    var _loc6_: number = NaN;
    var _loc7_: number = NaN;
    if (param3 != param4) {
      _loc5_ = param3 >> 16;
      _loc6_ = param3 >> 8 & 255;
      _loc7_ = param3 & 255;
      this._colors[this._colors.length] = [param1, param2, _loc5_, (param4 >> 16) - _loc5_, _loc6_, (param4 >> 8 & 255) - _loc6_, _loc7_, (param4 & 255) - _loc7_];
      this.overwriteProps[this.overwriteProps.length] = param2;
    }
  }

  killProps(param1: any): void {
    var _loc2_: number = this._colors.length - 1;
    while (_loc2_ > -1) {
      if (param1[this._colors[_loc2_][1]] != undefined) {
        this._colors.splice(_loc2_, 1);
      }
      _loc2_--;
    }
    super.killProps(param1);
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    var _loc3_: any[] = null;
    var _loc2_: number = this._colors.length;
    while (--_loc2_ > -1) {
      _loc3_ = this._colors[_loc2_];
      $dset(_loc3_[0], _loc3_[1], _loc3_[2] + param1 * _loc3_[3] << 16 | _loc3_[4] + param1 * _loc3_[5] << 8 | _loc3_[6] + param1 * _loc3_[7]);
    }
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(HexColorsPlugin, "com.greensock.plugins.HexColorsPlugin", {
  fields(this: HexColorsPlugin) {
    this._colors ??= null;
  },
  describe: "a:changeFactor:Number:writeonly",
});
