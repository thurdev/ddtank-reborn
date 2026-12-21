// Gerado de `ddt/data/analyze/EffortItemTemplateInfoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { EffortInfo } from "../effort/EffortInfo";
import { EffortQualificationInfo } from "../effort/EffortQualificationInfo";
import { EffortRewardInfo } from "../effort/EffortRewardInfo";

export class EffortItemTemplateInfoAnalyzer extends DataAnalyzer {
  declare list: DictionaryData;

  static readonly PATH: string = "AchievementList.xml";

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: XML = null;
    var _loc6_: EffortInfo = null;
    var _loc7_: XMLList = null;
    var _loc8_: number = 0;
    var _loc9_: XMLList = null;
    var _loc10_: number = 0;
    var _loc11_: EffortQualificationInfo = null;
    var _loc12_: EffortRewardInfo = null;
    var _loc2_: XML = new XML(param1);
    this.list = new DictionaryData();
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = _loc3_[_loc4_];
        _loc6_ = new EffortInfo();
        _loc6_.ID = int(_loc5_.attribute("ID"));
        _loc6_.PlaceID = int(_loc5_.attribute("PlaceID"));
        _loc6_.Title = String(_loc5_.attribute("Title"));
        _loc6_.Detail = String(_loc5_.attribute("Detail"));
        _loc6_.NeedMinLevel = int(_loc5_.attribute("NeedMinLevel"));
        _loc6_.NeedMaxLevel = int(_loc5_.attribute("NeedMaxLevel"));
        _loc6_.PreAchievementID = String(_loc5_.attribute("PreAchievementID"));
        _loc6_.IsOther = this.getBoolean(String(_loc5_.attribute("IsOther")));
        _loc6_.AchievementType = int(_loc5_.attribute("AchievementType"));
        _loc6_.CanHide = this.getBoolean(String(_loc5_.attribute("CanHide")));
        _loc6_.picId = int(_loc5_.attribute("PicID"));
        _loc6_.StartDate = new Date(String(_loc5_.attribute("StartDate")).substr(5, 2) + "/" + String(_loc5_.attribute("StartDate")).substr(8, 2) + "/" + String(_loc5_.attribute("StartDate")).substr(0, 4));
        _loc6_.EndDate = new Date(String(_loc5_.attribute("StartDate")).substr(5, 2) + "/" + String(_loc5_.attribute("StartDate")).substr(8, 2) + "/" + String(_loc5_.attribute("StartDate")).substr(0, 4));
        _loc6_.AchievementPoint = int(_loc5_.attribute("AchievementPoint"));
        _loc7_ = _loc5_.descendants("Item_Condiction");
        _loc8_ = 0;
        while (_loc8_ < _loc7_.length()) {
          _loc11_ = new EffortQualificationInfo();
          _loc11_.AchievementID = int(_loc7_[_loc8_].attribute("AchievementID"));
          _loc11_.CondictionID = int(_loc7_[_loc8_].attribute("CondictionID"));
          _loc11_.CondictionType = int(_loc7_[_loc8_].attribute("CondictionType"));
          _loc11_.Condiction_Para1 = int(_loc7_[_loc8_].attribute("Condiction_Para1"));
          _loc11_.Condiction_Para2 = int(_loc7_[_loc8_].attribute("Condiction_Para2"));
          _loc6_.addEffortQualification(_loc11_);
          _loc8_++;
        }
        _loc9_ = _loc5_.descendants("Item_Reward");
        _loc10_ = 0;
        while (_loc10_ < _loc9_.length()) {
          _loc12_ = new EffortRewardInfo();
          _loc12_.AchievementID = int(_loc9_[_loc10_].attribute("AchievementID"));
          _loc12_.RewardCount = int(_loc9_[_loc10_].attribute("RewardCount"));
          _loc12_.RewardPara = String(_loc9_[_loc10_].attribute("RewardPara"));
          _loc12_.RewardType = int(_loc9_[_loc10_].attribute("RewardType"));
          _loc12_.RewardValueId = int(_loc9_[_loc10_].attribute("RewardValueId"));
          _loc6_.addEffortReward(_loc12_);
          _loc10_++;
        }
        this.list.set(_loc6_.ID, _loc6_);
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

  getBoolean(param1: string): boolean {
    if (param1 == "true" || param1 == "1") {
      return true;
    }
    return false;
  }

}
$class(EffortItemTemplateInfoAnalyzer, "ddt.data.analyze.EffortItemTemplateInfoAnalyzer", {
  fields(this: EffortItemTemplateInfoAnalyzer) {
    this.list ??= null;
  },
  describe: "v:list:road7th.data::DictionaryData",
});
