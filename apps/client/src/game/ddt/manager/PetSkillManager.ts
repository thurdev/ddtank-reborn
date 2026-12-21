// Gerado de `ddt/manager/PetSkillManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { PetSkillAnalyzer } from "../data/analyze/PetSkillAnalyzer";
import type { PetSkillTemplateInfo } from "../../pet/date/PetSkillTemplateInfo";
import type { PetSkill } from "../../pet/date/PetSkill";

export class PetSkillManager {
  static _skills: Dictionary = null;

  constructor() {
    $init(this);
  }

  static setup(param1: PetSkillAnalyzer): void {
    PetSkillManager._skills = param1.list;
  }

  static getSkillByID(param1: number): PetSkillTemplateInfo {
    param1 |= 0;
    return PetSkillManager._skills.get(param1);
  }

  static fillPetSkill(param1: PetSkill): void {
    var _loc2_: PetSkillTemplateInfo = PetSkillManager.getSkillByID(param1.ID);
    if (_loc2_) {
      ObjectUtils.copyProperties(param1, _loc2_);
    }
  }

}
$class(PetSkillManager, "ddt.manager.PetSkillManager");
