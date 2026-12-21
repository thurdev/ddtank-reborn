// Gerado de `com/greensock/plugins/FramePlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import type { TweenLite } from "../TweenLite";

export class FramePlugin extends TweenPlugin {
  declare frame: number;
  declare _target: MovieClip;

  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "frame";
    this.overwriteProps = ["frame", "frameLabel"];
    this.round = true;
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    if (!($is(param1, MovieClip)) || isNaN(param2)) {
      return false;
    }
    this._target = $as(param1, MovieClip);
    this.frame = this._target.currentFrame;
    this.addTween(this, "frame", this.frame, param2, "frame");
    return true;
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    this.updateTweens(param1);
    this._target.gotoAndStop(this.frame);
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(FramePlugin, "com.greensock.plugins.FramePlugin", {
  fields(this: FramePlugin) {
    this.frame ??= 0;
    this._target ??= null;
  },
  describe: "v:frame:int;a:changeFactor:Number:writeonly",
});
