// Gerado de `consortion/analyze/ConsortionListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { ConsortiaInfo } from "../../ddt/data/ConsortiaInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class ConsortionListAnalyzer extends DataAnalyzer {
  declare consortionList: ConsortiaInfo[];
  declare consortionsTotalCount: number;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: ConsortiaInfo = null;
    this.consortionList = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.consortionsTotalCount = int(_loc2_.attribute("total"));
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new ConsortiaInfo();
        _loc5_.beginChanges();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        _loc5_.commitChanges();
        this.consortionList.push(_loc5_);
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
$class(ConsortionListAnalyzer, "consortion.analyze.ConsortionListAnalyzer", {
  fields(this: ConsortionListAnalyzer) {
    this.consortionList ??= null;
    this.consortionsTotalCount ??= 0;
  },
  describe: "v:consortionList:__AS3__.vec::Vector.<ddt.data::ConsortiaInfo>;v:consortionsTotalCount:int",
});
