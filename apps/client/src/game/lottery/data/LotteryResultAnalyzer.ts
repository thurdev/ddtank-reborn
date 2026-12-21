// Gerado de `lottery/data/LotteryResultAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { LotteryCardResultVO } from "./LotteryCardResultVO";
import { StringHelper } from "../../road7th/utils/StringHelper";

export class LotteryResultAnalyzer extends DataAnalyzer {
  declare lotteryResultList: LotteryCardResultVO[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: LotteryCardResultVO = null;
    var _loc6_: XMLList = null;
    var _loc7_: any[] = null;
    var _loc8_: number = 0;
    this.lotteryResultList = [];
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.child("WealthDivine");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new LotteryCardResultVO();
        _loc5_.resultIds = this.analyzeNumber(String(_loc3_[_loc4_].attribute("num")));
        if (_loc2_.child("page")[_loc4_]) {
          _loc6_ = _loc2_.child("page")[_loc4_].child("PlayerDivineNum");
          _loc7_ = new Array();
          _loc8_ = 0;
          while (_loc8_ < _loc6_.length()) {
            _loc7_ = _loc7_.concat(this.analyzeNumber(String(_loc6_[_loc8_].attribute("num"))));
            _loc8_++;
          }
          _loc5_.selfChooseIds = _loc7_;
          this.lotteryResultList.push(_loc5_);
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

  analyzeNumber(param1: string): any[] {
    if (StringHelper.isNullOrEmpty(param1)) {
      return [];
    }
    var _loc2_: any[] = param1.split(",");
    if (_loc2_.indexOf(0) > -1 || _loc2_.indexOf("0") > -1) {
      return [];
    }
    return _loc2_;
  }

}
$class(LotteryResultAnalyzer, "lottery.data.LotteryResultAnalyzer", {
  fields(this: LotteryResultAnalyzer) {
    this.lotteryResultList ??= null;
  },
  describe: "v:lotteryResultList:__AS3__.vec::Vector.<lottery.data::LotteryCardResultVO>",
});
