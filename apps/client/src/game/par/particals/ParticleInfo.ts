// Gerado de `par/particals/ParticleInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import { AbstractLifeEasing } from "../lifeeasing/AbstractLifeEasing";
import { DefaultCreator } from "../creators/DefaultCreator";
import type { IParticalCreator } from "../creators/IParticalCreator";

export class ParticleInfo {
  declare name: string;
  declare beginTime: number;
  declare endTime: number;
  declare lifeOrient: number;
  declare lifeSize: number;
  declare countOrient: number;
  declare countSize: number;
  declare sizeOrient: number;
  declare sizeSize: number;
  declare vOrient: number;
  declare vSize: number;
  declare weightOrient: number;
  declare weightSize: number;
  declare spinOrient: number;
  declare spinSize: number;
  declare motionVOrient: number;
  declare motionVSize: number;
  declare alphaOrient: number;
  declare colorOrient: number;
  declare keepColor: boolean;
  declare keepOldFirst: boolean;
  declare blendMode: string;
  declare displayCreator: number;
  declare lifeEasing: AbstractLifeEasing;
  declare rotation: number;

  declare static DEFAULT_CREATOR: IParticalCreator;
  declare static DEFAULT_LIFEEASING: AbstractLifeEasing;

  constructor() {
    $init(this);
  }

}
$class(ParticleInfo, "par.particals.ParticleInfo", {
  fields(this: ParticleInfo) {
    this.name = "particle";
    this.beginTime = 0;
    this.endTime = 1000;
    this.lifeOrient = 1;
    this.lifeSize = 0;
    this.countOrient = 1;
    this.countSize = 0;
    this.sizeOrient = 1;
    this.sizeSize = 0;
    this.vOrient = 0;
    this.vSize = 0;
    this.weightOrient = 0;
    this.weightSize = 0;
    this.spinOrient = 0;
    this.spinSize = 0;
    this.motionVOrient = 0;
    this.motionVSize = 0;
    this.alphaOrient = 1;
    this.colorOrient = 0;
    this.keepColor = false;
    this.keepOldFirst = false;
    this.blendMode = "add";
    this.displayCreator = 0;
    this.lifeEasing ??= null;
    this.rotation = 0;
    this.lifeEasing = ParticleInfo.DEFAULT_LIFEEASING;
  },
  describe: "v:name:String;v:beginTime:Number;v:endTime:Number;v:lifeOrient:Number;v:lifeSize:Number;v:countOrient:Number;v:countSize:Number;v:sizeOrient:Number;v:sizeSize:Number;v:vOrient:Number;v:vSize:Number;v:weightOrient:Number;v:weightSize:Number;v:spinOrient:Number;v:spinSize:Number;v:motionVOrient:Number;v:motionVSize:Number;v:alphaOrient:uint;v:colorOrient:uint;v:keepColor:Boolean;v:keepOldFirst:Boolean;v:blendMode:String;v:displayCreator:uint;v:lifeEasing:par.lifeeasing::AbstractLifeEasing;v:rotation:Number",
});
$statics(ParticleInfo, ["DEFAULT_CREATOR","DEFAULT_LIFEEASING"], () => {
  ParticleInfo.DEFAULT_CREATOR = new DefaultCreator();
  ParticleInfo.DEFAULT_LIFEEASING = new AbstractLifeEasing();
});
