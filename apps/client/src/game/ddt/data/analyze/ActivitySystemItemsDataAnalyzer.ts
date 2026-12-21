// Gerado de `ddt/data/analyze/ActivitySystemItemsDataAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { GuildMemberWeekItemsInfo } from "../../../guildMemberWeek/data/GuildMemberWeekItemsInfo";
import { ChickActivationInfo } from "../../../chickActivation/data/ChickActivationInfo";
import { GuildMemberWeekManager } from "../../../guildMemberWeek/manager/GuildMemberWeekManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class ActivitySystemItemsDataAnalyzer extends DataAnalyzer {
  declare guildMemberWeekDataList: any[];
  declare chickActivationDataList: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc6_: any[] = null;
    var _loc7_: GuildMemberWeekItemsInfo = null;
    var _loc8_: any[] = null;
    var _loc12_: any[] = null;
    var _loc13_: ChickActivationInfo = null;
    var _loc14_: any[] = null;
    this.guildMemberWeekDataList = [];
    this.chickActivationDataList = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        if (_loc3_[_loc4_].attribute("ActivityType").toString() == String(GuildMemberWeekManager.instance.getGiftType)) {
          _loc7_ = new GuildMemberWeekItemsInfo();
          ObjectUtils.copyPorpertiesByXML(_loc7_, _loc3_[_loc4_]);
          _loc8_ = this.guildMemberWeekDataList[_loc7_.Quality - 1];
          if (!_loc8_) {
            _loc8_ = [];
          }
          _loc8_.push(_loc7_);
          this.guildMemberWeekDataList[_loc7_.Quality - 1] = _loc8_;
        }
        else if (_loc3_[_loc4_].attribute("ActivityType").toString() == "40") {
          _loc13_ = new ChickActivationInfo();
          ObjectUtils.copyPorpertiesByXML(_loc13_, _loc3_[_loc4_]);
          if (_loc13_.Quality >= 10001 && _loc13_.Quality <= 10010) {
            _loc14_ = this.chickActivationDataList[12];
            if (!_loc14_) {
              _loc14_ = new Array();
            }
            _loc14_.push(_loc13_);
            _loc14_.sortOn("Quality", Array.NUMERIC);
            this.chickActivationDataList[12] = _loc14_;
          }
          else {
            _loc14_ = this.chickActivationDataList[_loc13_.Quality];
            if (!_loc14_) {
              _loc14_ = new Array();
            }
            _loc14_.push(_loc13_);
            this.chickActivationDataList[_loc13_.Quality] = _loc14_;
          }
        }
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
    }
  }

}
$class(ActivitySystemItemsDataAnalyzer, "ddt.data.analyze.ActivitySystemItemsDataAnalyzer", {
  fields(this: ActivitySystemItemsDataAnalyzer) {
    this.guildMemberWeekDataList ??= null;
    this.chickActivationDataList ??= null;
  },
  describe: "v:guildMemberWeekDataList:Array;v:chickActivationDataList:Array",
});
