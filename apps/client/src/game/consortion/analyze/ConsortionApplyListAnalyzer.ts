// Gerado de `consortion/analyze/ConsortionApplyListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { ConsortiaApplyInfo } from "../data/ConsortiaApplyInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class ConsortionApplyListAnalyzer extends DataAnalyzer {
  declare applyList: ConsortiaApplyInfo[];
  declare totalCount: number;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: ConsortiaApplyInfo = null;
    this.applyList = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.totalCount = int(_loc2_.attribute("total"));
      _loc3_ = $toXML(_loc2_).descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new ConsortiaApplyInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this.applyList.push(_loc5_);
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
$class(ConsortionApplyListAnalyzer, "consortion.analyze.ConsortionApplyListAnalyzer", {
  fields(this: ConsortionApplyListAnalyzer) {
    this.applyList ??= null;
    this.totalCount ??= 0;
  },
  describe: "v:applyList:__AS3__.vec::Vector.<consortion.data::ConsortiaApplyInfo>;v:totalCount:int",
});
