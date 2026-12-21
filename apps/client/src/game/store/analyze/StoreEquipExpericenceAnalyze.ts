// Gerado de `store/analyze/StoreEquipExpericenceAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../road7th/data/DictionaryData";

export class StoreEquipExpericenceAnalyze extends DataAnalyzer {
  declare expericence: any[];
  declare necklaceStrengthExpList: DictionaryData;
  declare necklaceStrengthPlusList: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: XML = new XML(param1);
    this.expericence = [];
    this.necklaceStrengthExpList = new DictionaryData();
    this.necklaceStrengthPlusList = new DictionaryData();
    if (_loc6_.attribute("value").toString() == "true") {
      _loc2_ = _loc6_.descendants("item");
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        this.expericence[_loc3_] = int(_loc2_[_loc3_].attribute("Exp"));
        _loc4_ = int(_loc2_[_loc3_].attribute("NecklaceStrengthExp"));
        _loc5_ = int(_loc2_[_loc3_].attribute("NecklaceStrengthPlus"));
        this.necklaceStrengthExpList.add(_loc3_, _loc4_);
        this.necklaceStrengthPlusList.add(_loc3_, _loc5_);
        _loc3_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc6_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(StoreEquipExpericenceAnalyze, "store.analyze.StoreEquipExpericenceAnalyze", {
  fields(this: StoreEquipExpericenceAnalyze) {
    this.expericence ??= null;
    this.necklaceStrengthExpList ??= null;
    this.necklaceStrengthPlusList ??= null;
  },
  describe: "v:expericence:Array;v:necklaceStrengthExpList:road7th.data::DictionaryData;v:necklaceStrengthPlusList:road7th.data::DictionaryData",
});
