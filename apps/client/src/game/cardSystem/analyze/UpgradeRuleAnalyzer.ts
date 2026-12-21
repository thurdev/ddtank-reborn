// Gerado de `cardSystem/analyze/UpgradeRuleAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { SetsUpgradeRuleInfo } from "../data/SetsUpgradeRuleInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class UpgradeRuleAnalyzer extends DataAnalyzer {
  declare upgradeRuleVec: SetsUpgradeRuleInfo[];

  constructor(param1: Function) {
    super(param1);
    this.upgradeRuleVec = [];
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: SetsUpgradeRuleInfo = null;
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = _loc3_.length();
      _loc5_ = 0;
      while (_loc5_ < _loc4_) {
        _loc6_ = new SetsUpgradeRuleInfo();
        ObjectUtils.copyPorpertiesByXML(_loc6_, _loc3_[_loc5_]);
        this.upgradeRuleVec.push(_loc6_);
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
$class(UpgradeRuleAnalyzer, "cardSystem.analyze.UpgradeRuleAnalyzer", {
  fields(this: UpgradeRuleAnalyzer) {
    this.upgradeRuleVec ??= null;
  },
  describe: "v:upgradeRuleVec:__AS3__.vec::Vector.<cardSystem.data::SetsUpgradeRuleInfo>",
});
