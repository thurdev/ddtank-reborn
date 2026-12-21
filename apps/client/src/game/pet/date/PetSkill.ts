// Gerado de `pet/date/PetSkill.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PetSkillTemplateInfo } from "./PetSkillTemplateInfo";
import { PetSkillManager } from "../../ddt/manager/PetSkillManager";

export class PetSkill extends PetSkillTemplateInfo {
  declare _equiped: boolean;

  constructor(param1: number) {
    param1 |= 0;
    super();
    this.ID = param1;
    PetSkillManager.fillPetSkill(this);
  }

  get Equiped(): boolean {
    return this._equiped;
  }

  set Equiped(param1: boolean) {
    this._equiped = param1;
  }

}
$class(PetSkill, "pet.date.PetSkill", {
  fields(this: PetSkill) {
    this._equiped ??= false;
  },
  describe: "a:Equiped:Boolean:readwrite",
});
