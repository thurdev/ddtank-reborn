// Gerado de `ddt/data/analyze/DailyLeagueAwardAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DailyLeagueAwardInfo } from "../DailyLeagueAwardInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class DailyLeagueAwardAnalyzer extends DataAnalyzer {
  declare list: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: DailyLeagueAwardInfo = null;
    var _loc2_: XML = new XML(param1);
    this.list = new Array();
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new DailyLeagueAwardInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this.list.push(_loc5_);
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
$class(DailyLeagueAwardAnalyzer, "ddt.data.analyze.DailyLeagueAwardAnalyzer", {
  fields(this: DailyLeagueAwardAnalyzer) {
    this.list ??= null;
  },
  describe: "v:list:Array",
});
