// Gerado de `ddt/manager/PetInfoManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { PetInfoAnalyzer } from "../data/analyze/PetInfoAnalyzer";
import type { PetTemplateInfo } from "../../pet/date/PetTemplateInfo";
import type { PetInfo } from "../../pet/date/PetInfo";

export class PetInfoManager {
  static _list: Dictionary = null;

  constructor() {
    $init(this);
  }

  static setup(param1: PetInfoAnalyzer): void {
    PetInfoManager._list = param1.list;
  }

  static getPetByTemplateID(param1: number): PetTemplateInfo {
    param1 |= 0;
    return PetInfoManager._list.get(param1);
  }

  static fillPetInfo(param1: PetInfo): void {
    var _loc2_: PetTemplateInfo = PetInfoManager._list.get(param1.TemplateID);
    ObjectUtils.copyProperties(param1, _loc2_);
  }

}
$class(PetInfoManager, "ddt.manager.PetInfoManager");
