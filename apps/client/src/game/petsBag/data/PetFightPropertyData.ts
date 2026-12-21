// Gerado de `petsBag/data/PetFightPropertyData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PetFightPropertyData {
  declare Agility: number;
  declare Attack: number;
  declare Blood: number;
  declare Defence: number;
  declare Exp: number;
  declare ID: number;
  declare Lucky: number;

  constructor() {
    $init(this);
  }

}
$class(PetFightPropertyData, "petsBag.data.PetFightPropertyData", {
  fields(this: PetFightPropertyData) {
    this.Agility ??= 0;
    this.Attack ??= 0;
    this.Blood ??= 0;
    this.Defence ??= 0;
    this.Exp ??= 0;
    this.ID ??= 0;
    this.Lucky ??= 0;
  },
  describe: "v:Agility:int;v:Attack:int;v:Blood:int;v:Defence:int;v:Exp:int;v:ID:int;v:Lucky:int",
});
