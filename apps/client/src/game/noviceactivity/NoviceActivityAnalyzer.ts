// Gerado de `noviceactivity/NoviceActivityAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../com/pickgliss/loader/DataAnalyzer";
import { NoviceActivityInfo } from "./NoviceActivityInfo";
import { NoviceActivityRightAwardInfo } from "./NoviceActivityRightAwardInfo";

export class NoviceActivityAnalyzer extends DataAnalyzer {
  declare _activityInfos: any[];
  declare _firstrechargeawards: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: XMLList = null;
    var _loc6_: number = 0;
    var _loc7_: any = null;
    var _loc8_: NoviceActivityInfo = null;
    var _loc9_: XMLList = null;
    var _loc10_: number = 0;
    var _loc11_: NoviceActivityRightAwardInfo = null;
    var _loc12_: XMLList = null;
    var _loc13_: number = 0;
    var _loc14_: any = null;
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("ActivityType");
      this._activityInfos = [];
      this._firstrechargeawards = [];
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        if (_loc3_[_loc4_].attribute("value").toString() == 7) {
          _loc5_ = new XMLList();
          _loc5_ = _loc3_[_loc4_].children()[0].children();
          _loc6_ = 0;
          while (_loc6_ < _loc5_.length()) {
            _loc7_ = new Object();
            _loc7_.TemplateID = _loc5_[_loc6_].attribute("TemplateId");
            _loc7_.Count = _loc5_[_loc6_].attribute("Count");
            _loc7_.StrengthLevel = _loc5_[_loc6_].attribute("StrengthLevel");
            _loc7_.AttackCompose = _loc5_[_loc6_].attribute("AttackCompose");
            _loc7_.DefendCompose = _loc5_[_loc6_].attribute("DefendCompose");
            _loc7_.LuckCompose = _loc5_[_loc6_].attribute("LuckCompose");
            _loc7_.AgilityCompose = _loc5_[_loc6_].attribute("AgilityCompose");
            _loc7_.IsBind = _loc5_[_loc6_].attribute("IsBind");
            _loc7_.ValidDate = _loc5_[_loc6_].attribute("ValidDate");
            this._firstrechargeawards.push(_loc7_);
            _loc6_++;
          }
        }
        else {
          _loc8_ = new NoviceActivityInfo();
          _loc8_.activityType = int(_loc3_[_loc4_].attribute("value"));
          _loc8_.awardList = [];
          _loc9_ = _loc3_[_loc4_].children();
          _loc10_ = 0;
          while (_loc10_ < _loc9_.length()) {
            _loc11_ = new NoviceActivityRightAwardInfo();
            _loc11_.subActivityType = int(_loc9_[_loc10_].attribute("SubActivityType"));
            _loc11_.condition = int(_loc9_[_loc10_].attribute("Condition"));
            _loc11_.awardList = [];
            _loc12_ = _loc9_[_loc10_].children();
            _loc13_ = 0;
            while (_loc13_ < _loc12_.length()) {
              _loc14_ = new Object();
              _loc14_.TemplateID = _loc12_[_loc13_].attribute("TemplateId");
              _loc14_.Count = _loc12_[_loc13_].attribute("Count");
              _loc14_.StrengthLevel = _loc12_[_loc13_].attribute("StrengthLevel");
              _loc14_.AttackCompose = _loc12_[_loc13_].attribute("AttackCompose");
              _loc14_.DefendCompose = _loc12_[_loc13_].attribute("DefendCompose");
              _loc14_.LuckCompose = _loc12_[_loc13_].attribute("LuckCompose");
              _loc14_.AgilityCompose = _loc12_[_loc13_].attribute("AgilityCompose");
              _loc14_.IsBind = _loc12_[_loc13_].attribute("IsBind");
              _loc14_.ValidDate = _loc12_[_loc13_].attribute("ValidDate");
              _loc11_.awardList.push(_loc14_);
              _loc13_++;
            }
            _loc8_.awardList.push(_loc11_);
            _loc10_++;
          }
          this._activityInfos.push(_loc8_);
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

  get activityInfos(): any[] {
    return this._activityInfos;
  }

  get firstrechargeawards(): any[] {
    return this._firstrechargeawards;
  }

}
$class(NoviceActivityAnalyzer, "noviceactivity.NoviceActivityAnalyzer", {
  fields(this: NoviceActivityAnalyzer) {
    this._activityInfos ??= null;
    this._firstrechargeawards ??= null;
  },
  describe: "a:activityInfos:Array:readonly;a:firstrechargeawards:Array:readonly",
});
