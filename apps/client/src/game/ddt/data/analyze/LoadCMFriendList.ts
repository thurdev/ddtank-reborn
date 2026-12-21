// Gerado de `ddt/data/analyze/LoadCMFriendList.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int, uint } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { CMFriendInfo } from "../CMFriendInfo";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { PlayerManager } from "../../manager/PlayerManager";

export class LoadCMFriendList extends DataAnalyzer {
  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc5_: number = 0;
    var _loc6_: CMFriendInfo = null;
    var _loc7_: number = 0;
    var _loc8_: string = null;
    var _loc2_: DictionaryData = new DictionaryData();
    var _loc3_: XML = new XML(param1);
    var _loc4_: XMLList = _loc3_.descendants("Item");
    if (_loc3_.attribute("value").toString() == "true") {
      _loc5_ = 0;
      while (_loc5_ < _loc4_.length()) {
        _loc6_ = new CMFriendInfo();
        _loc6_.NickName = String(_loc4_[_loc5_].attribute("NickName"));
        _loc6_.UserName = String(_loc4_[_loc5_].attribute("UserName"));
        _loc6_.UserId = uint(_loc4_[_loc5_].attribute("UserId"));
        _loc6_.Photo = String(_loc4_[_loc5_].attribute("Photo"));
        _loc6_.PersonWeb = String(_loc4_[_loc5_].attribute("PersonWeb"));
        _loc6_.OtherName = String(_loc4_[_loc5_].attribute("OtherName"));
        _loc6_.level = int(_loc4_[_loc5_].attribute("Level"));
        _loc7_ = int(_loc4_[_loc5_].attribute("Sex"));
        if (_loc7_ == 0) {
          _loc6_.sex = false;
        }
        else {
          _loc6_.sex = true;
        }
        _loc8_ = String(_loc4_[_loc5_].attribute("IsExist"));
        if (_loc8_ == "true") {
          _loc6_.IsExist = true;
        }
        else {
          _loc6_.IsExist = false;
        }
        if (!(_loc6_.IsExist && PlayerManager.Instance.friendList.get(_loc6_.UserId))) {
          _loc2_.add(_loc6_.UserName, _loc6_);
        }
        _loc5_++;
      }
      PlayerManager.Instance.CMFriendList = _loc2_;
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc3_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(LoadCMFriendList, "ddt.data.analyze.LoadCMFriendList");
