// Gerado de `com/greensock/plugins/TintPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, uint } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import { ColorTransform } from "@ddt/flash/geom/ColorTransform";
import { DisplayObject } from "@ddt/flash/display/DisplayObject";
import { PropTween } from "../core/PropTween";
import type { Transform } from "@ddt/flash/geom/Transform";
import type { TweenLite } from "../TweenLite";

export class TintPlugin extends TweenPlugin {
  declare _transform: Transform;
  declare _ct: ColorTransform;
  declare _ignoreAlpha: boolean;

  static readonly API: number = 1;
  static _props: any[] = ["redMultiplier", "greenMultiplier", "blueMultiplier", "alphaMultiplier", "redOffset", "greenOffset", "blueOffset", "alphaOffset"];

  constructor() {
    super();
    this.propName = "tint";
    this.overwriteProps = ["tint"];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    if (!($is(param1, DisplayObject))) {
      return false;
    }
    var _loc4_: ColorTransform = new ColorTransform();
    if (param2 != null && param3.vars.removeTint != true) {
      _loc4_.color = uint(param2);
    }
    this._ignoreAlpha = true;
    this.init($as(param1, DisplayObject), _loc4_);
    return true;
  }

  init(param1: DisplayObject, param2: ColorTransform): void {
    var _loc4_: string = null;
    this._transform = param1.transform;
    this._ct = this._transform.colorTransform;
    var _loc3_: number = TintPlugin._props.length;
    while (_loc3_--) {
      _loc4_ = TintPlugin._props[_loc3_];
      if (this._ct[_loc4_] != param2[_loc4_]) {
        this._tweens[this._tweens.length] = new PropTween(this._ct, _loc4_, this._ct[_loc4_], param2[_loc4_] - this._ct[_loc4_], "tint", false);
      }
    }
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    var _loc2_: ColorTransform = null;
    this.updateTweens(param1);
    if (this._ignoreAlpha) {
      _loc2_ = this._transform.colorTransform;
      this._ct.alphaMultiplier = _loc2_.alphaMultiplier;
      this._ct.alphaOffset = _loc2_.alphaOffset;
    }
    this._transform.colorTransform = this._ct;
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(TintPlugin, "com.greensock.plugins.TintPlugin", {
  fields(this: TintPlugin) {
    this._transform ??= null;
    this._ct ??= null;
    this._ignoreAlpha ??= false;
  },
  describe: "a:changeFactor:Number:writeonly",
});
