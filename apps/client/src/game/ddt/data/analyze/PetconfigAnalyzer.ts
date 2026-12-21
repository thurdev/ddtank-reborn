// Gerado de `ddt/data/analyze/PetconfigAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $statics, $toXML, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { PetConfigInfo } from "../../../pet/date/PetConfigInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class PetconfigAnalyzer extends DataAnalyzer {
  declare static PetCofnig: PetConfigInfo;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: XML = null;
    var _loc2_: XML = $toXML(param1);
    var _loc3_: XMLList = _loc2_.descendants("item");
    for (_loc4_ of $each(_loc3_)) {
      ObjectUtils.copyPorpertiesByXML(PetconfigAnalyzer.PetCofnig, _loc4_);
    }
    this.onAnalyzeComplete();
  }

}
$class(PetconfigAnalyzer, "ddt.data.analyze.PetconfigAnalyzer");
$statics(PetconfigAnalyzer, ["PetCofnig"], () => {
  PetconfigAnalyzer.PetCofnig = new PetConfigInfo();
});
