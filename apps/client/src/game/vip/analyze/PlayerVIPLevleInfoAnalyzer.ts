// Gerado de `vip/analyze/PlayerVIPLevleInfoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { VipModelInfo } from "../data/VipModelInfo";
import { Dictionary } from "@ddt/flash/utils/Dictionary";

export class PlayerVIPLevleInfoAnalyzer extends DataAnalyzer {
  declare info: VipModelInfo;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XML = null;
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: Dictionary = null;
    this.info = new VipModelInfo();
    _loc2_ = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.info.maxExp = int(_loc2_.attribute("maxExp"));
      this.info.ExpForEachDay = int(_loc2_.attribute("ExpForEachDay"));
      this.info.ExpDecreaseForEachDay = int(_loc2_.attribute("ExpDecreaseForEachDay"));
      this.info.upRuleDescription = String(_loc2_.attribute("Description"));
      this.info.RewardDescription = String(_loc2_.attribute("RewardInfo"));
      _loc3_ = _loc2_.descendants("Levels");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new Dictionary();
        _loc5_.set("level", _loc3_[_loc4_].attribute("Level"));
        _loc5_.set("ExpNeeded", _loc3_[_loc4_].attribute("ExpNeeded"));
        _loc5_.set("Description", _loc3_[_loc4_].attribute("Description"));
        this.info.levelInfo.set(_loc4_, _loc5_);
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
$class(PlayerVIPLevleInfoAnalyzer, "vip.analyze.PlayerVIPLevleInfoAnalyzer", {
  fields(this: PlayerVIPLevleInfoAnalyzer) {
    this.info ??= null;
  },
  describe: "v:info:vip.data::VipModelInfo",
});
