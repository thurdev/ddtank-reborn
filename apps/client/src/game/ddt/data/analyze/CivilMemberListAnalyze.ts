// Gerado de `ddt/data/analyze/CivilMemberListAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { PlayerInfo } from "../player/PlayerInfo";
import { CivilPlayerInfo } from "../player/CivilPlayerInfo";
import { PlayerState } from "../player/PlayerState";

export class CivilMemberListAnalyze extends DataAnalyzer {
  declare civilMemberList: any[];
  declare _page: number;
  declare _name: string;
  declare _sex: boolean;
  declare _totalPage: number;

  static readonly PATH: string = "MarryInfoPageList.ashx";

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc5_: PlayerInfo = null;
    _loc3_ = null;
    var _loc4_: number = 0;
    _loc5_ = null;
    var _loc6_: CivilPlayerInfo = null;
    this.civilMemberList = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Info");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new PlayerInfo();
        _loc5_.beginChanges();
        _loc5_.ID = Number(_loc3_[_loc4_].attribute("UserID"));
        _loc5_.NickName = String(_loc3_[_loc4_].attribute("NickName"));
        _loc5_.ConsortiaID = int(_loc3_[_loc4_].attribute("ConsortiaID"));
        _loc5_.ConsortiaName = String(_loc3_[_loc4_].attribute("ConsortiaName"));
        _loc5_.Sex = this.converBoolean(String(_loc3_[_loc4_].attribute("Sex")));
        _loc5_.WinCount = int(_loc3_[_loc4_].attribute("Win"));
        _loc5_.TotalCount = int(_loc3_[_loc4_].attribute("Total"));
        _loc5_.EscapeCount = int(_loc3_[_loc4_].attribute("Escape"));
        _loc5_.GP = int(_loc3_[_loc4_].attribute("GP"));
        _loc5_.Style = String(_loc3_[_loc4_].attribute("Style"));
        _loc5_.Colors = String(_loc3_[_loc4_].attribute("Colors"));
        _loc5_.Hide = int(_loc3_[_loc4_].attribute("Hide"));
        _loc5_.Grade = int(_loc3_[_loc4_].attribute("Grade"));
        _loc5_.playerState = new PlayerState(int(_loc3_[_loc4_].attribute("State")));
        _loc5_.Repute = int(_loc3_[_loc4_].attribute("Repute"));
        _loc5_.Skin = String(_loc3_[_loc4_].attribute("Skin"));
        _loc5_.Offer = int(_loc3_[_loc4_].attribute("Offer"));
        _loc5_.IsMarried = this.converBoolean(String(_loc3_[_loc4_].attribute("IsMarried")));
        _loc5_.Nimbus = int(_loc3_[_loc4_].attribute("Nimbus"));
        _loc5_.DutyName = String(_loc3_[_loc4_].attribute("DutyName"));
        _loc5_.FightPower = int(_loc3_[_loc4_].attribute("FightPower"));
        _loc5_.AchievementPoint = int(_loc3_[_loc4_].attribute("AchievementPoint"));
        _loc5_.honor = String(_loc3_[_loc4_].attribute("Rank"));
        _loc5_.typeVIP = int(_loc3_[_loc4_].attribute("typeVIP"));
        _loc5_.VIPLevel = int(_loc3_[_loc4_].attribute("VIPLevel"));
        _loc6_ = new CivilPlayerInfo();
        _loc6_.UserId = _loc5_.ID;
        _loc6_.MarryInfoID = int(_loc3_[_loc4_].attribute("ID"));
        _loc6_.IsPublishEquip = this.converBoolean(String(_loc3_[_loc4_].attribute("IsPublishEquip")));
        _loc6_.Introduction = String(_loc3_[_loc4_].attribute("Introduction"));
        _loc6_.IsConsortia = this.converBoolean(String(_loc3_[_loc4_].attribute("IsConsortia")));
        _loc6_.info = _loc5_;
        this.civilMemberList.push(_loc6_);
        _loc5_.commitChanges();
        _loc4_++;
      }
      this._totalPage = int(Math.ceil(int(_loc2_.attribute("total")) / 12));
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  converBoolean(param1: string): boolean {
    if (param1 == "true") {
      return true;
    }
    return false;
  }

}
$class(CivilMemberListAnalyze, "ddt.data.analyze.CivilMemberListAnalyze", {
  fields(this: CivilMemberListAnalyze) {
    this.civilMemberList ??= null;
    this._page ??= 0;
    this._name ??= null;
    this._sex ??= false;
    this._totalPage ??= 0;
  },
  describe: "v:civilMemberList:Array;v:_page:int;v:_name:String;v:_sex:Boolean;v:_totalPage:int",
});
