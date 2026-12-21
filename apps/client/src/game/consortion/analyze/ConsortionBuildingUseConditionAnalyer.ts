// Gerado de `consortion/analyze/ConsortionBuildingUseConditionAnalyer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { ConsortiaAssetLevelOffer } from "../data/ConsortiaAssetLevelOffer";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class ConsortionBuildingUseConditionAnalyer extends DataAnalyzer {
  declare useConditionList: ConsortiaAssetLevelOffer[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: ConsortiaAssetLevelOffer = null;
    this.useConditionList = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = $toXML(_loc2_).descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new ConsortiaAssetLevelOffer();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this.useConditionList.push(_loc5_);
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(ConsortionBuildingUseConditionAnalyer, "consortion.analyze.ConsortionBuildingUseConditionAnalyer", {
  fields(this: ConsortionBuildingUseConditionAnalyer) {
    this.useConditionList ??= null;
  },
  describe: "v:useConditionList:__AS3__.vec::Vector.<consortion.data::ConsortiaAssetLevelOffer>",
});
