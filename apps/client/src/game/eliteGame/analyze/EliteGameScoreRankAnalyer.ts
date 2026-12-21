// Gerado de `eliteGame/analyze/EliteGameScoreRankAnalyer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, $sort, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { EliteGameAllScoreRankInfo } from "../info/EliteGameAllScoreRankInfo";
import { EliteGameScroeRankInfo } from "../info/EliteGameScroeRankInfo";

export class EliteGameScoreRankAnalyer extends DataAnalyzer {
  declare scoreRankInfo: EliteGameAllScoreRankInfo;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: XMLList = null;
    var _loc6_: EliteGameScroeRankInfo[] = null;
    var _loc7_: number = 0;
    var _loc8_: EliteGameScroeRankInfo = null;
    this.scoreRankInfo = new EliteGameAllScoreRankInfo();
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.scoreRankInfo.lassUpdateTime = String(_loc2_.attribute("lastUpdateTime"));
      _loc3_ = _loc2_.child("ItemSet");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = _loc3_[_loc4_].child("Item");
        _loc6_ = [];
        _loc7_ = 0;
        while (_loc7_ < _loc5_.length()) {
          _loc8_ = new EliteGameScroeRankInfo();
          _loc8_.nickName = String(_loc5_[_loc7_].attribute("PlayerName"));
          _loc8_.rank = int(_loc5_[_loc7_].attribute("PlayerRank"));
          _loc8_.scroe = int(_loc5_[_loc7_].attribute("PlayerScore"));
          _loc6_.push(_loc8_);
          _loc7_++;
        }
        $sort(_loc6_, $m(this, "compare"));
        if (_loc3_[_loc4_].attribute("value").toString() == "1") {
          this.scoreRankInfo.rank30_40 = _loc6_;
        }
        else {
          this.scoreRankInfo.rank41_50 = _loc6_;
        }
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

  compare(param1: EliteGameScroeRankInfo, param2: EliteGameScroeRankInfo): number {
    return param1.rank > param2.rank ? Number(Number(1)) : (param1.rank == param2.rank ? Number(Number(0)) : Number(Number(-1)));
  }

}
$class(EliteGameScoreRankAnalyer, "eliteGame.analyze.EliteGameScoreRankAnalyer", {
  fields(this: EliteGameScoreRankAnalyer) {
    this.scoreRankInfo ??= null;
  },
  describe: "v:scoreRankInfo:eliteGame.info::EliteGameAllScoreRankInfo",
});
