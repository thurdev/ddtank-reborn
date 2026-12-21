// Gerado de `ddt/data/analyze/DaylyGiveAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { DaylyGiveInfo } from "../DaylyGiveInfo";
import { DailyAwardType } from "../DailyAwardType";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { DailyManager } from "../../../daily/DailyManager";

export class DaylyGiveAnalyzer extends DataAnalyzer {
  declare list: any[];
  declare signAwardList: any[];
  declare signAwardCounts: any[];
  declare userAwardLog: number;
  declare awardLen: number;
  declare _xml: XML;
  declare _awardDic: Dictionary;
  declare list200: any[];
  declare list201: any[];
  declare list203: any[];
  declare list205: any[];
  declare list210: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: number = 0;
    var _loc4_: DaylyGiveInfo = null;
    var _loc5_: DaylyGiveInfo = null;
    var _loc6_: DaylyGiveInfo = null;
    var _loc7_: DaylyGiveInfo = null;
    var _loc8_: DaylyGiveInfo = null;
    var _loc9_: DaylyGiveInfo = null;
    this._xml = new XML(param1);
    this.list = new Array();
    this.list200 = new Array();
    this.list201 = new Array();
    this.list203 = new Array();
    this.list205 = new Array();
    this.list210 = new Array();
    this.signAwardList = new Array();
    this._awardDic = new Dictionary(true);
    this.signAwardCounts = new Array();
    if (this._xml.attribute("value").toString() == "true") {
      _loc2_ = this._xml.descendants("Item");
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        if (_loc2_[_loc3_].attribute("GetWay").toString() == DailyAwardType.Normal) {
          _loc4_ = new DaylyGiveInfo();
          ObjectUtils.copyPorpertiesByXML(_loc4_, _loc2_[_loc3_]);
          this.list.push(_loc4_);
        }
        else if (_loc2_[_loc3_].attribute("GetWay").toString() == DailyAwardType.Sign) {
          _loc4_ = new DaylyGiveInfo();
          ObjectUtils.copyPorpertiesByXML(_loc4_, _loc2_[_loc3_]);
          this.signAwardList.push(_loc4_);
          if (!this._awardDic.get(String(_loc2_[_loc3_].attribute("AwardDays")))) {
            this._awardDic.set(String(_loc2_[_loc3_].attribute("AwardDays")), true);
            this.signAwardCounts.push(_loc2_[_loc3_].attribute("AwardDays"));
          }
        }
        if (_loc2_[_loc3_].attribute("GetWay").toString() == 200) {
          _loc5_ = new DaylyGiveInfo();
          ObjectUtils.copyPorpertiesByXML(_loc5_, _loc2_[_loc3_]);
          DailyManager.list200.push(_loc5_);
          this.list200.push(_loc5_);
        }
        if (_loc2_[_loc3_].attribute("GetWay").toString() == 201) {
          _loc6_ = new DaylyGiveInfo();
          ObjectUtils.copyPorpertiesByXML(_loc6_, _loc2_[_loc3_]);
          DailyManager.list201.push(_loc6_);
          this.list201.push(_loc6_);
        }
        if (_loc2_[_loc3_].attribute("GetWay").toString() == 203) {
          _loc7_ = new DaylyGiveInfo();
          ObjectUtils.copyPorpertiesByXML(_loc7_, _loc2_[_loc3_]);
          DailyManager.list203.push(_loc7_);
          this.list203.push(_loc7_);
        }
        if (_loc2_[_loc3_].attribute("GetWay").toString() == 205) {
          _loc8_ = new DaylyGiveInfo();
          ObjectUtils.copyPorpertiesByXML(_loc8_, _loc2_[_loc3_]);
          DailyManager.list205.push(_loc8_);
          this.list205.push(_loc8_);
        }
        if (_loc2_[_loc3_].attribute("GetWay").toString() == 210) {
          _loc9_ = new DaylyGiveInfo();
          ObjectUtils.copyPorpertiesByXML(_loc9_, _loc2_[_loc3_]);
          DailyManager.list210.push(_loc9_);
          this.list210.push(_loc9_);
        }
        _loc3_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(DaylyGiveAnalyzer, "ddt.data.analyze.DaylyGiveAnalyzer", {
  fields(this: DaylyGiveAnalyzer) {
    this.list ??= null;
    this.signAwardList ??= null;
    this.signAwardCounts ??= null;
    this.userAwardLog ??= 0;
    this.awardLen ??= 0;
    this._xml ??= null;
    this._awardDic ??= null;
    this.list200 ??= null;
    this.list201 ??= null;
    this.list203 ??= null;
    this.list205 ??= null;
    this.list210 ??= null;
  },
  describe: "v:list:Array;v:signAwardList:Array;v:signAwardCounts:Array;v:userAwardLog:int;v:awardLen:int;v:list200:Array;v:list201:Array;v:list203:Array;v:list205:Array;v:list210:Array",
});
