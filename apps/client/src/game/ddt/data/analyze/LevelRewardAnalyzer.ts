// Gerado de `ddt/data/analyze/LevelRewardAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $toXML, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { LevelRewardInfo } from "../../../trainer/data/LevelRewardInfo";

export class LevelRewardAnalyzer extends DataAnalyzer {
  declare list: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: XML = null;
    var _loc5_: number = 0;
    var _loc6_: Dictionary = null;
    var _loc7_: XMLList = null;
    var _loc8_: XML = null;
    var _loc9_: LevelRewardInfo = null;
    var _loc2_: XML = $toXML(param1);
    var _loc3_: XMLList = _loc2_.child("reward");
    for (_loc4_ of $each(_loc3_)) {
      _loc5_ = int(_loc4_.attribute("level"));
      _loc6_ = new Dictionary();
      _loc7_ = _loc4_.child("rewardItem");
      for (_loc8_ of $each(_loc7_)) {
        _loc9_ = new LevelRewardInfo();
        _loc9_.sort = int(_loc8_.attribute("sort"));
        _loc9_.title = String(_loc8_.attribute("title"));
        _loc9_.content = String(_loc8_.attribute("content"));
        _loc9_.girlItems = String(_loc8_.attribute("items")).split("|")[0].split(",");
        _loc9_.boyItems = String(_loc8_.attribute("items")).split("|")[1].split(",");
        _loc6_.set(_loc9_.sort, _loc9_);
      }
      this.list.set(_loc5_, _loc6_);
    }
    this.onAnalyzeComplete();
  }

}
$class(LevelRewardAnalyzer, "ddt.data.analyze.LevelRewardAnalyzer", {
  fields(this: LevelRewardAnalyzer) {
    this.list ??= null;
    this.list = new Dictionary();
  },
  describe: "v:list:flash.utils::Dictionary",
});
