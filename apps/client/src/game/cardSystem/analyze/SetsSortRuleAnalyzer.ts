// Gerado de `cardSystem/analyze/SetsSortRuleAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { SetsInfo } from "../data/SetsInfo";

export class SetsSortRuleAnalyzer extends DataAnalyzer {
  declare setsVector: SetsInfo[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: SetsInfo = null;
    var _loc6_: number = 0;
    var _loc7_: XMLList = null;
    var _loc8_: number = 0;
    this.setsVector = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new SetsInfo();
        _loc5_.ID = String(_loc3_[_loc4_].attribute("ID"));
        _loc5_.name = String(_loc3_[_loc4_].attribute("Name"));
        _loc5_.storyDescript = String(_loc3_[_loc4_].attribute("Description"));
        _loc6_ = int(parseInt(_loc3_[_loc4_].attribute("SuitID")) - 1);
        _loc7_ = _loc3_[_loc4_].descendants("Card");
        _loc8_ = 0;
        while (_loc8_ < _loc7_.length()) {
          if (_loc7_[_loc8_].attribute("ID").toString() != "0") {
            _loc5_.cardIdVec.push(parseInt(_loc7_[_loc8_].attribute("ID")));
          }
          _loc8_++;
        }
        this.setsVector.push(_loc5_);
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
$class(SetsSortRuleAnalyzer, "cardSystem.analyze.SetsSortRuleAnalyzer", {
  fields(this: SetsSortRuleAnalyzer) {
    this.setsVector ??= null;
  },
  describe: "v:setsVector:__AS3__.vec::Vector.<cardSystem.data::SetsInfo>",
});
