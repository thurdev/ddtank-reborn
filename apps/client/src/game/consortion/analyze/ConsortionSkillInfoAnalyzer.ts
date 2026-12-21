// Gerado de `consortion/analyze/ConsortionSkillInfoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { ConsortionSkillInfo } from "../data/ConsortionSkillInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class ConsortionSkillInfoAnalyzer extends DataAnalyzer {
  declare skillInfoList: ConsortionSkillInfo[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: ConsortionSkillInfo = null;
    this.skillInfoList = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = $toXML(_loc2_).descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new ConsortionSkillInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this.skillInfoList.push(_loc5_);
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
$class(ConsortionSkillInfoAnalyzer, "consortion.analyze.ConsortionSkillInfoAnalyzer", {
  fields(this: ConsortionSkillInfoAnalyzer) {
    this.skillInfoList ??= null;
  },
  describe: "v:skillInfoList:__AS3__.vec::Vector.<consortion.data::ConsortionSkillInfo>",
});
