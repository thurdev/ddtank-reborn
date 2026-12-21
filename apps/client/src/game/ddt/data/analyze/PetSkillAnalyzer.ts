// Gerado de `ddt/data/analyze/PetSkillAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $toXML, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { PetSkillTemplateInfo } from "../../../pet/date/PetSkillTemplateInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class PetSkillAnalyzer extends DataAnalyzer {
  declare list: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: XML = null;
    var _loc5_: PetSkillTemplateInfo = null;
    var _loc2_: XML = $toXML(param1);
    var _loc3_: XMLList = _loc2_.descendants("item");
    for (_loc4_ of $each(_loc3_)) {
      _loc5_ = new PetSkillTemplateInfo();
      ObjectUtils.copyPorpertiesByXML(_loc5_, _loc4_);
      this.list.set(_loc5_.ID, _loc5_);
    }
    this.onAnalyzeComplete();
  }

}
$class(PetSkillAnalyzer, "ddt.data.analyze.PetSkillAnalyzer", {
  fields(this: PetSkillAnalyzer) {
    this.list ??= null;
    this.list = new Dictionary();
  },
  describe: "v:list:flash.utils::Dictionary",
});
