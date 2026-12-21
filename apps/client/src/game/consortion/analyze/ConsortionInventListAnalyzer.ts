// Gerado de `consortion/analyze/ConsortionInventListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { ConsortiaInventData } from "../data/ConsortiaInventData";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class ConsortionInventListAnalyzer extends DataAnalyzer {
  declare inventList: ConsortiaInventData[];
  declare totalCount: number;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: ConsortiaInventData = null;
    this.inventList = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.totalCount = int(_loc2_.attribute("total"));
      _loc3_ = $toXML(_loc2_).descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new ConsortiaInventData();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this.inventList.push(_loc5_);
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
$class(ConsortionInventListAnalyzer, "consortion.analyze.ConsortionInventListAnalyzer", {
  fields(this: ConsortionInventListAnalyzer) {
    this.inventList ??= null;
    this.totalCount ??= 0;
  },
  describe: "v:inventList:__AS3__.vec::Vector.<consortion.data::ConsortiaInventData>;v:totalCount:int",
});
