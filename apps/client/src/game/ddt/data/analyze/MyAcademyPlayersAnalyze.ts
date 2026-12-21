// Gerado de `ddt/data/analyze/MyAcademyPlayersAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { FriendListPlayer } from "../player/FriendListPlayer";
import { PlayerState } from "../player/PlayerState";
import { DateUtils } from "../../../road7th/utils/DateUtils";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class MyAcademyPlayersAnalyze extends DataAnalyzer {
  declare myAcademyPlayers: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: FriendListPlayer = null;
    var _loc6_: PlayerState = null;
    var _loc7_: string = null;
    var _loc2_: XML = new XML(param1);
    this.myAcademyPlayers = new DictionaryData();
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new FriendListPlayer();
        _loc5_.ID = Number(_loc3_[_loc4_].attribute("UserID"));
        _loc6_ = new PlayerState(int(_loc3_[_loc4_].attribute("State")));
        _loc5_.playerState = _loc6_;
        _loc5_.apprenticeshipState = int(_loc3_[_loc4_].attribute("ApprenticeshipState"));
        _loc5_.IsMarried = _loc3_[_loc4_].attribute("IsMarried");
        _loc7_ = String(_loc3_[_loc4_].attribute("LastDate"));
        _loc5_.lastDate = DateUtils.dealWithStringDate(_loc7_);
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this.myAcademyPlayers.add(_loc5_.ID, _loc5_);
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
$class(MyAcademyPlayersAnalyze, "ddt.data.analyze.MyAcademyPlayersAnalyze", {
  fields(this: MyAcademyPlayersAnalyze) {
    this.myAcademyPlayers ??= null;
  },
  describe: "v:myAcademyPlayers:road7th.data::DictionaryData",
});
