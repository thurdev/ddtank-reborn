// Gerado de `luckStar/model/LuckStarRankAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { LuckStarPlayerInfo } from "./LuckStarPlayerInfo";
import { LuckStarManager } from "../manager/LuckStarManager";

export class LuckStarRankAnalyzer extends DataAnalyzer {
  static readonly MAX_LIST: number = 5;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: LuckStarPlayerInfo[] = null;
    var _loc4_: XMLList = null;
    var _loc5_: any[] = null;
    var _loc6_: LuckStarPlayerInfo = null;
    var _loc7_: number = 0;
    var _loc8_: LuckStarPlayerInfo = null;
    var _loc2_: XML = $toXML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc4_ = _loc2_.descendants("rankInfo");
      _loc5_ = [];
      _loc7_ = 0;
      while (_loc7_ < _loc4_.length()) {
        if (_loc7_ % LuckStarRankAnalyzer.MAX_LIST == 0 || _loc7_ == 0) {
          _loc3_ = [];
          _loc5_.push(_loc3_);
        }
        _loc6_ = new LuckStarPlayerInfo();
        _loc6_.name = String(_loc4_[_loc7_].attribute("nickName"));
        _loc6_.rank = int(_loc4_[_loc7_].attribute("rank"));
        _loc6_.starNum = int(_loc4_[_loc7_].attribute("useStarNum"));
        _loc6_.isVip = int(_loc4_[_loc7_].attribute("isVip")) != 0;
        _loc3_.push(_loc6_);
        _loc7_++;
      }
      _loc8_ = new LuckStarPlayerInfo();
      _loc8_.rank = int(_loc2_.child("myRank").attribute("rank"));
      _loc8_.starNum = int(_loc2_.child("myRank").attribute("useStarNum"));
      LuckStarManager.Instance.model.selfInfo = _loc8_;
      LuckStarManager.Instance.model.lastDate = String(_loc2_.attribute("lastUpdateTime"));
      LuckStarManager.Instance.model.rank = _loc5_;
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(LuckStarRankAnalyzer, "luckStar.model.LuckStarRankAnalyzer");
