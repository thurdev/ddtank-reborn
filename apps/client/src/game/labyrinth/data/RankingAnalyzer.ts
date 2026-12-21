// Gerado de `labyrinth/data/RankingAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { RankingInfo } from "./RankingInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class RankingAnalyzer extends DataAnalyzer {
  declare list: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: RankingInfo = null;
    var _loc5_: number = 0;
    this.list = [];
    var _loc2_: XML = new XML(param1);
    var _loc3_: XMLList = _loc2_.descendants("Item");
    if (_loc2_.attribute("value").toString() == "true") {
      _loc5_ = 0;
      while (_loc5_ < _loc3_.length()) {
        _loc4_ = new RankingInfo();
        ObjectUtils.copyPorpertiesByXML(_loc4_, _loc3_[_loc5_]);
        this.list.push(_loc4_);
        _loc5_++;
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
$class(RankingAnalyzer, "labyrinth.data.RankingAnalyzer", {
  fields(this: RankingAnalyzer) {
    this.list ??= null;
  },
  describe: "v:list:Array",
});
