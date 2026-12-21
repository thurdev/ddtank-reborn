// Gerado de `par/emitters/EmitterInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EmitterInfo {
  declare id: number;
  declare name: string;
  declare beginAngle: number;
  declare endAngle: number;
  declare interval: number;
  declare life: number;
  declare particales: any[];

  constructor() {
    $init(this);
  }

}
$class(EmitterInfo, "par.emitters.EmitterInfo", {
  fields(this: EmitterInfo) {
    this.id = 0;
    this.name = "emitter";
    this.beginAngle = 0;
    this.endAngle = 6.283185307179586;
    this.interval = 0.04;
    this.life = 1;
    this.particales ??= null;
    this.particales = new Array();
  },
  describe: "v:id:Number;v:name:String;v:beginAngle:Number;v:endAngle:Number;v:interval:Number;v:life:Number;v:particales:Array",
});
