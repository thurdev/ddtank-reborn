// Gerado de `petsBag/data/PetFarmGuildeInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PetFarmGuildeInfo {
  declare arrowID: number;
  declare PreArrowID: number;
  declare NextArrowID: number;
  declare isFinish: boolean;

  constructor() {
    $init(this);
  }

}
$class(PetFarmGuildeInfo, "petsBag.data.PetFarmGuildeInfo", {
  fields(this: PetFarmGuildeInfo) {
    this.arrowID ??= 0;
    this.PreArrowID ??= 0;
    this.NextArrowID ??= 0;
    this.isFinish ??= false;
  },
  describe: "v:arrowID:int;v:PreArrowID:int;v:NextArrowID:int;v:isFinish:Boolean",
});
