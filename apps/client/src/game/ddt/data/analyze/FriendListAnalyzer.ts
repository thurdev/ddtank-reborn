// Gerado de `ddt/data/analyze/FriendListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { CustomInfo } from "../../../im/info/CustomInfo";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { FriendListPlayer } from "../player/FriendListPlayer";
import { PlayerState } from "../player/PlayerState";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { PlayerManager } from "../../manager/PlayerManager";
import { PathManager } from "../../manager/PathManager";
import { IMController } from "../../../im/IMController";

export class FriendListAnalyzer extends DataAnalyzer {
  declare customList: CustomInfo[];
  declare friendlist: DictionaryData;
  declare blackList: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: XMLList = null;
    var _loc7_: number = 0;
    var _loc8_: CustomInfo = null;
    var _loc9_: CustomInfo = null;
    var _loc10_: FriendListPlayer = null;
    var _loc11_: PlayerState = null;
    var _loc12_: any[] = null;
    var _loc2_: XML = new XML(param1);
    this.friendlist = new DictionaryData();
    this.blackList = new DictionaryData();
    this.customList = [];
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("customList");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        if (_loc3_[_loc4_].attribute("Name").toString() != "") {
          _loc8_ = new CustomInfo();
          ObjectUtils.copyPorpertiesByXML(_loc8_, _loc3_[_loc4_]);
          this.customList.push(_loc8_);
        }
        _loc4_++;
      }
      _loc5_ = 0;
      while (_loc5_ < this.customList.length) {
        if (this.customList[_loc5_].ID == 1) {
          _loc9_ = this.customList[_loc5_];
          this.customList.splice(_loc5_, 1);
          this.customList.push(_loc9_);
        }
        _loc5_++;
      }
      _loc6_ = _loc2_.descendants("Item");
      _loc7_ = 0;
      while (_loc7_ < _loc6_.length()) {
        _loc10_ = new FriendListPlayer();
        ObjectUtils.copyPorpertiesByXML(_loc10_, _loc6_[_loc7_]);
        if (_loc10_.Birthday != "Null") {
          _loc12_ = _loc10_.Birthday.split(/-/g);
          _loc10_.BirthdayDate = new Date();
          _loc10_.BirthdayDate.fullYearUTC = Number(_loc12_[0]);
          _loc10_.BirthdayDate.monthUTC = Number(_loc12_[1]) - 1;
          _loc10_.BirthdayDate.dateUTC = Number(_loc12_[2]);
        }
        _loc11_ = new PlayerState(int(_loc2_.child("Item")[_loc7_].attribute("State")));
        _loc10_.playerState = _loc11_;
        _loc10_.apprenticeshipState = int(_loc2_.child("Item")[_loc7_].attribute("ApprenticeshipState"));
        if (_loc10_.Relation != 1) {
          this.friendlist.add(_loc10_.ID, _loc10_);
        }
        else {
          this.blackList.add(_loc10_.ID, _loc10_);
        }
        _loc7_++;
      }
      if (PlayerManager.Instance.Self.IsFirst == 1 && PathManager.CommunityExist()) {
        IMController.Instance.createConsortiaLoader();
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
$class(FriendListAnalyzer, "ddt.data.analyze.FriendListAnalyzer", {
  fields(this: FriendListAnalyzer) {
    this.customList ??= null;
    this.friendlist ??= null;
    this.blackList ??= null;
  },
  describe: "v:customList:__AS3__.vec::Vector.<im.info::CustomInfo>;v:friendlist:road7th.data::DictionaryData;v:blackList:road7th.data::DictionaryData",
});
