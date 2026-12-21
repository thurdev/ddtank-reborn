// Gerado de `consortion/analyze/ConsortionMemberAnalyer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { ConsortiaPlayerInfo } from "../../ddt/data/player/ConsortiaPlayerInfo";
import { PlayerState } from "../../ddt/data/player/PlayerState";
import { ConsortionModelControl } from "../ConsortionModelControl";
import { PlayerManager } from "../../ddt/manager/PlayerManager";

export class ConsortionMemberAnalyer extends DataAnalyzer {
  declare consortionMember: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc5_: ConsortiaPlayerInfo = null;
    _loc3_ = null;
    var _loc4_: number = 0;
    _loc5_ = null;
    var _loc6_: PlayerState = null;
    var _loc2_: XML = new XML(param1);
    this.consortionMember = new DictionaryData();
    if (_loc2_.attribute("value").toString() == "true") {
      ConsortionModelControl.Instance.model.systemDate = String($toXML(_loc2_).attribute("currentDate"));
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new ConsortiaPlayerInfo();
        _loc5_.beginChanges();
        _loc5_.IsVote = this.converBoolean(String(_loc3_[_loc4_].attribute("IsVote")));
        _loc5_.privateID = int(_loc3_[_loc4_].attribute("ID"));
        _loc5_.ConsortiaID = PlayerManager.Instance.Self.ConsortiaID;
        _loc5_.ConsortiaName = PlayerManager.Instance.Self.ConsortiaName;
        _loc5_.DutyID = int(_loc3_[_loc4_].attribute("DutyID"));
        _loc5_.DutyName = String(_loc3_[_loc4_].attribute("DutyName"));
        _loc5_.GP = int(_loc3_[_loc4_].attribute("GP"));
        _loc5_.Grade = int(_loc3_[_loc4_].attribute("Grade"));
        _loc5_.FightPower = int(_loc3_[_loc4_].attribute("FightPower"));
        _loc5_.AchievementPoint = int(_loc3_[_loc4_].attribute("AchievementPoint"));
        _loc5_.honor = String(_loc3_[_loc4_].attribute("Rank"));
        _loc5_.IsChat = this.converBoolean(String(_loc3_[_loc4_].attribute("IsChat")));
        _loc5_.IsDiplomatism = this.converBoolean(String(_loc3_[_loc4_].attribute("IsDiplomatism")));
        _loc5_.IsDownGrade = this.converBoolean(String(_loc3_[_loc4_].attribute("IsDownGrade")));
        _loc5_.IsEditorDescription = this.converBoolean(String(_loc3_[_loc4_].attribute("IsEditorDescription")));
        _loc5_.IsEditorPlacard = this.converBoolean(String(_loc3_[_loc4_].attribute("IsEditorPlacard")));
        _loc5_.IsEditorUser = this.converBoolean(String(_loc3_[_loc4_].attribute("IsEditorUser")));
        _loc5_.IsExpel = this.converBoolean(String(_loc3_[_loc4_].attribute("IsExpel")));
        _loc5_.IsInvite = this.converBoolean(String(_loc3_[_loc4_].attribute("IsInvite")));
        _loc5_.IsManageDuty = this.converBoolean(String(_loc3_[_loc4_].attribute("IsManageDuty")));
        _loc5_.IsRatify = this.converBoolean(String(_loc3_[_loc4_].attribute("IsRatify")));
        _loc5_.IsUpGrade = this.converBoolean(String(_loc3_[_loc4_].attribute("IsUpGrade")));
        _loc5_.IsBandChat = this.converBoolean(String(_loc3_[_loc4_].attribute("IsBanChat")));
        _loc5_.Offer = int(_loc3_[_loc4_].attribute("Offer"));
        _loc5_.RatifierID = int(_loc3_[_loc4_].attribute("RatifierID"));
        _loc5_.RatifierName = String(_loc3_[_loc4_].attribute("RatifierName"));
        _loc5_.Remark = String(_loc3_[_loc4_].attribute("Remark"));
        _loc5_.Repute = int(_loc3_[_loc4_].attribute("Repute"));
        _loc6_ = new PlayerState(int(_loc3_[_loc4_].attribute("State")));
        _loc5_.playerState = _loc6_;
        _loc5_.LastDate = String(_loc3_[_loc4_].attribute("LastDate"));
        _loc5_.ID = Number(_loc3_[_loc4_].attribute("UserID"));
        _loc5_.NickName = String(_loc3_[_loc4_].attribute("UserName"));
        _loc5_.typeVIP = int(_loc3_[_loc4_].attribute("typeVIP"));
        _loc5_.VIPLevel = int(_loc3_[_loc4_].attribute("VIPLevel"));
        _loc5_.LoginName = String(_loc3_[_loc4_].attribute("LoginName"));
        _loc5_.Sex = this.converBoolean(String(_loc3_[_loc4_].attribute("Sex")));
        _loc5_.EscapeCount = int(_loc3_[_loc4_].attribute("EscapeCount"));
        _loc5_.Right = int(_loc3_[_loc4_].attribute("Right"));
        _loc5_.WinCount = int(_loc3_[_loc4_].attribute("WinCount"));
        _loc5_.TotalCount = int(_loc3_[_loc4_].attribute("TotalCount"));
        _loc5_.RichesOffer = int(_loc3_[_loc4_].attribute("RichesOffer"));
        _loc5_.RichesRob = int(_loc3_[_loc4_].attribute("RichesRob"));
        _loc5_.UseOffer = int(_loc3_[_loc4_].attribute("TotalRichesOffer"));
        _loc5_.DutyLevel = int(_loc3_[_loc4_].attribute("DutyLevel"));
        _loc5_.LastWeekRichesOffer = int(parseInt(_loc3_[_loc4_].attribute("LastWeekRichesOffer")));
        _loc5_.commitChanges();
        this.consortionMember.add(_loc5_.ID, _loc5_);
        if (_loc5_.ID == PlayerManager.Instance.Self.ID) {
          PlayerManager.Instance.Self.ConsortiaID = _loc5_.ConsortiaID;
          PlayerManager.Instance.Self.DutyLevel = _loc5_.DutyLevel;
          PlayerManager.Instance.Self.DutyName = _loc5_.DutyName;
          PlayerManager.Instance.Self.Right = _loc5_.Right;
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

  converBoolean(param1: string): boolean {
    return param1 == "true" ? Boolean(Boolean(true)) : Boolean(Boolean(false));
  }

}
$class(ConsortionMemberAnalyer, "consortion.analyze.ConsortionMemberAnalyer", {
  fields(this: ConsortionMemberAnalyer) {
    this.consortionMember ??= null;
  },
  describe: "v:consortionMember:road7th.data::DictionaryData",
});
