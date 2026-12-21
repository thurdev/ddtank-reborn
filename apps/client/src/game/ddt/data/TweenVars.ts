// Gerado de `ddt/data/TweenVars.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class TweenVars {
  declare x: number;
  declare y: number;
  declare z: number;
  declare width: number;
  declare height: number;
  declare scaleX: number;
  declare scaleY: number;
  declare scaleZ: number;
  declare rotation: number;
  declare rotationX: number;
  declare rotationY: number;
  declare rotationZ: number;
  declare alpha: number;
  declare visible: boolean;
  declare duration: number;

  constructor() {
    $init(this);
  }

}
$class(TweenVars, "ddt.data.TweenVars", {
  fields(this: TweenVars) {
    this.x ??= NaN;
    this.y ??= NaN;
    this.z ??= NaN;
    this.width ??= NaN;
    this.height ??= NaN;
    this.scaleX ??= NaN;
    this.scaleY ??= NaN;
    this.scaleZ ??= NaN;
    this.rotation ??= NaN;
    this.rotationX ??= NaN;
    this.rotationY ??= NaN;
    this.rotationZ ??= NaN;
    this.alpha ??= NaN;
    this.visible ??= false;
    this.duration ??= NaN;
  },
  describe: "v:x:Number;v:y:Number;v:z:Number;v:width:Number;v:height:Number;v:scaleX:Number;v:scaleY:Number;v:scaleZ:Number;v:rotation:Number;v:rotationX:Number;v:rotationY:Number;v:rotationZ:Number;v:alpha:Number;v:visible:Boolean;v:duration:Number",
});
