// Gerado de `pet/date/PetEquipData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PetEquipData {
  declare eqType: number;
  declare eqTemplateID: number;
  declare startTime: string;
  declare ValidDate: number;

  constructor() {
    $init(this);
  }

}
$class(PetEquipData, "pet.date.PetEquipData", {
  fields(this: PetEquipData) {
    this.eqType ??= 0;
    this.eqTemplateID ??= 0;
    this.startTime ??= null;
    this.ValidDate ??= 0;
  },
  describe: "v:eqType:int;v:eqTemplateID:int;v:startTime:String;v:ValidDate:int",
});
