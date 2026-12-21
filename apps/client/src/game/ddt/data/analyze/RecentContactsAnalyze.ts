// Gerado de `ddt/data/analyze/RecentContactsAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { FriendListPlayer } from "../player/FriendListPlayer";
import { PlayerState } from "../player/PlayerState";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class RecentContactsAnalyze extends DataAnalyzer {
  declare recentContacts: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: FriendListPlayer = null;
    var _loc6_: PlayerState = null;
    var _loc2_: XML = new XML(param1);
    this.recentContacts = new DictionaryData();
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new FriendListPlayer();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        _loc6_ = new PlayerState(int(_loc2_.child("Item")[_loc4_].attribute("State")));
        _loc5_.playerState = _loc6_;
        this.recentContacts.add(_loc5_.ID, _loc5_);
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
$class(RecentContactsAnalyze, "ddt.data.analyze.RecentContactsAnalyze", {
  fields(this: RecentContactsAnalyze) {
    this.recentContacts ??= null;
  },
  describe: "v:recentContacts:road7th.data::DictionaryData",
});
