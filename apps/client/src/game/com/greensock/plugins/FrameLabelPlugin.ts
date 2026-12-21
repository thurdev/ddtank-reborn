// Gerado de `com/greensock/plugins/FrameLabelPlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, int } from "@ddt/flash/as3";
import { FramePlugin } from "./FramePlugin";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import type { TweenLite } from "../TweenLite";

export class FrameLabelPlugin extends FramePlugin {
  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "frameLabel";
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    if ($is(!param3.target, MovieClip)) {
      return false;
    }
    this._target = $as(param1, MovieClip);
    this.frame = this._target.currentFrame;
    var _loc4_: any[] = this._target.currentLabels;
    var _loc5_: string = param2;
    var _loc6_: number = this._target.currentFrame;
    var _loc7_: number = _loc4_.length;
    while (_loc7_--) {
      if (_loc4_[_loc7_].name == _loc5_) {
        _loc6_ = int(_loc4_[_loc7_].frame);
        break;
      }
    }
    if (this.frame != _loc6_) {
      this.addTween(this, "frame", this.frame, _loc6_, "frame");
    }
    return true;
  }

}
$class(FrameLabelPlugin, "com.greensock.plugins.FrameLabelPlugin");
