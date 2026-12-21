// Gerado de `consortion/analyze/ConsortionEventListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { ConsortiaEventInfo } from "../../ddt/data/ConsortiaEventInfo";

export class ConsortionEventListAnalyzer extends DataAnalyzer {
  declare eventList: ConsortiaEventInfo[];

  constructor(param1: Function = null) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: ConsortiaEventInfo = null;
    this.eventList = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new ConsortiaEventInfo();
        _loc5_.ID = int(_loc3_[_loc4_].attribute("ID"));
        _loc5_.ConsortiaID = int(_loc3_[_loc4_].attribute("ConsortiaID"));
        _loc5_.Date = String(_loc3_[_loc4_].attribute("Date"));
        _loc5_.Type = int(_loc3_[_loc4_].attribute("Type"));
        _loc5_.NickName = String(_loc3_[_loc4_].attribute("NickName"));
        _loc5_.EventValue = int(_loc3_[_loc4_].attribute("EventValue"));
        _loc5_.ManagerName = String(_loc3_[_loc4_].attribute("ManagerName"));
        this.eventList.push(_loc5_);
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
$class(ConsortionEventListAnalyzer, "consortion.analyze.ConsortionEventListAnalyzer", {
  fields(this: ConsortionEventListAnalyzer) {
    this.eventList ??= null;
  },
  describe: "v:eventList:__AS3__.vec::Vector.<ddt.data::ConsortiaEventInfo>",
});
