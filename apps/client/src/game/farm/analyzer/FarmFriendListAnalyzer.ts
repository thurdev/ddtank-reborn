// Gerado de `farm/analyzer/FarmFriendListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $toXML, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { FramFriendStateInfo } from "../modelx/FramFriendStateInfo";
import { SimpleLandStateInfo } from "../modelx/SimpleLandStateInfo";
import { DateUtils } from "../../road7th/utils/DateUtils";

export class FarmFriendListAnalyzer extends DataAnalyzer {
  declare list: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: XML = null;
    var _loc5_: FramFriendStateInfo = null;
    var _loc6_: SimpleLandStateInfo[] = null;
    var _loc7_: XMLList = null;
    var _loc8_: XML = null;
    var _loc9_: SimpleLandStateInfo = null;
    var _loc2_: XML = $toXML(param1);
    var _loc3_: XMLList = _loc2_.child("Item");
    for (_loc4_ of $each(_loc3_)) {
      _loc5_ = new FramFriendStateInfo();
      _loc5_.id = int(_loc4_.attribute("UserID"));
      _loc6_ = [];
      _loc7_ = _loc4_.child("Item");
      for (_loc8_ of $each(_loc7_)) {
        _loc9_ = new SimpleLandStateInfo();
        _loc9_.seedId = int(_loc8_.attribute("SeedID"));
        _loc9_.AccelerateDate = int(_loc8_.attribute("AcclerateDate"));
        _loc9_.plantTime = DateUtils.decodeDated(String(_loc8_.attribute("GrowTime")));
        _loc9_.isStolen = _loc8_.attribute("IsCanStolen").toString() == "true" ? Boolean(Boolean(true)) : Boolean(Boolean(false));
        _loc6_.push(_loc9_);
      }
      _loc5_.setLandStateVec = _loc6_;
      this.list.add(_loc5_.id, _loc5_);
    }
    this.onAnalyzeComplete();
  }

}
$class(FarmFriendListAnalyzer, "farm.analyzer.FarmFriendListAnalyzer", {
  fields(this: FarmFriendListAnalyzer) {
    this.list ??= null;
    this.list = new DictionaryData();
  },
  describe: "v:list:road7th.data::DictionaryData",
});
