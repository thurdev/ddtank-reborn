// Gerado de `com/greensock/plugins/VolumePlugin.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TweenPlugin } from "./TweenPlugin";
import type { SoundTransform } from "@ddt/flash/media/SoundTransform";
import type { TweenLite } from "../TweenLite";

export class VolumePlugin extends TweenPlugin {
  declare _target: any;
  declare _st: SoundTransform;

  static readonly API: number = 1;

  constructor() {
    super();
    this.propName = "volume";
    this.overwriteProps = ["volume"];
  }

  onInitTween(param1: any, param2: any, param3: TweenLite): boolean {
    if (isNaN(param2) || param1.hasOwnProperty("volume") || !param1.hasOwnProperty("soundTransform")) {
      return false;
    }
    this._target = param1;
    this._st = this._target.soundTransform;
    this.addTween(this._st, "volume", this._st.volume, param2, "volume");
    return true;
  }

  set changeFactor(param1: number) {
    param1 = +param1;
    this.updateTweens(param1);
    this._target.soundTransform = this._st;
  }

  get changeFactor(): any { return super.changeFactor; }
}
$class(VolumePlugin, "com.greensock.plugins.VolumePlugin", {
  fields(this: VolumePlugin) {
    this._target ??= null;
    this._st ??= null;
  },
  describe: "a:changeFactor:Number:writeonly",
});
