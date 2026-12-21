// Gerado de `petsBag/data/PetStarExpData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PetStarExpData {
  declare Exp: number;
  declare NewID: number;
  declare OldID: number;

  constructor() {
    $init(this);
  }

}
$class(PetStarExpData, "petsBag.data.PetStarExpData", {
  fields(this: PetStarExpData) {
    this.Exp ??= 0;
    this.NewID ??= 0;
    this.OldID ??= 0;
  },
  describe: "v:Exp:int;v:NewID:int;v:OldID:int",
});
