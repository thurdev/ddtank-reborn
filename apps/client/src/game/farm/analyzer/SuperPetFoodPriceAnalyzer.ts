// Gerado de `farm/analyzer/SuperPetFoodPriceAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $toXML, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { SuperPetFoodPriceInfo } from "../modelx/SuperPetFoodPriceInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class SuperPetFoodPriceAnalyzer extends DataAnalyzer {
  declare list: SuperPetFoodPriceInfo[];

  static readonly Path: string = "PetExpItemPrice.xml";

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc5_: XML = null;
    var _loc6_: SuperPetFoodPriceInfo = null;
    var _loc2_: XML = $toXML(param1);
    var _loc3_: XMLList = _loc2_.descendants("Item");
    this.list = [];
    for (_loc5_ of $each(_loc3_)) {
      _loc6_ = new SuperPetFoodPriceInfo();
      ObjectUtils.copyPorpertiesByXML(_loc6_, _loc5_);
      this.list.push(_loc6_);
    }
    this.onAnalyzeComplete();
  }

}
$class(SuperPetFoodPriceAnalyzer, "farm.analyzer.SuperPetFoodPriceAnalyzer", {
  fields(this: SuperPetFoodPriceAnalyzer) {
    this.list ??= null;
  },
  describe: "v:list:__AS3__.vec::Vector.<farm.modelx::SuperPetFoodPriceInfo>",
});
