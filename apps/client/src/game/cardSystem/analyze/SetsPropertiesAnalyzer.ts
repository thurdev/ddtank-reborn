// Gerado de `cardSystem/analyze/SetsPropertiesAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { SetsPropertyInfo } from "../data/SetsPropertyInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class SetsPropertiesAnalyzer extends DataAnalyzer {
  declare setsList: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: string = null;
    var _loc6_: SetsPropertyInfo[] = null;
    var _loc7_: XMLList = null;
    var _loc8_: number = 0;
    var _loc9_: SetsPropertyInfo = null;
    this.setsList = new DictionaryData();
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Card");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = String(_loc3_[_loc4_].attribute("CardID"));
        _loc6_ = [];
        _loc7_ = _loc3_[_loc4_].descendants("Item");
        _loc8_ = 0;
        while (_loc8_ < _loc7_.length()) {
          if (_loc7_[_loc8_].attribute("condition").toString() != "0") {
            _loc9_ = new SetsPropertyInfo();
            ObjectUtils.copyPorpertiesByXML(_loc9_, _loc7_[_loc8_]);
            _loc6_.push(_loc9_);
          }
          _loc8_++;
        }
        this.setsList.add(_loc5_, _loc6_);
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

}
$class(SetsPropertiesAnalyzer, "cardSystem.analyze.SetsPropertiesAnalyzer", {
  fields(this: SetsPropertiesAnalyzer) {
    this.setsList ??= null;
  },
  describe: "v:setsList:road7th.data::DictionaryData",
});
