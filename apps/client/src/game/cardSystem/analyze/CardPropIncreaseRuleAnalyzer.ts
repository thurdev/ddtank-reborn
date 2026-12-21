// Gerado de `cardSystem/analyze/CardPropIncreaseRuleAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { CardPropIncreaseInfo } from "../data/CardPropIncreaseInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class CardPropIncreaseRuleAnalyzer extends DataAnalyzer {
  declare _levelIncre: DictionaryData;
  declare propIncreaseDic: DictionaryData;

  constructor(param1: Function) {
    super(param1);
    this.propIncreaseDic = new DictionaryData();
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: CardPropIncreaseInfo = null;
    var _loc6_: string = null;
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new CardPropIncreaseInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        _loc6_ = String(_loc3_[_loc4_].attribute("Id"));
        if (this.propIncreaseDic.get(_loc6_) == null) {
          this.propIncreaseDic.set(_loc6_, new DictionaryData());
          this.propIncreaseDic.get(_loc6_).add(_loc5_.Level, _loc5_);
        }
        else {
          this.propIncreaseDic.get(_loc6_).add(_loc5_.Level, _loc5_);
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

}
$class(CardPropIncreaseRuleAnalyzer, "cardSystem.analyze.CardPropIncreaseRuleAnalyzer", {
  fields(this: CardPropIncreaseRuleAnalyzer) {
    this._levelIncre ??= null;
    this.propIncreaseDic ??= null;
  },
  describe: "v:propIncreaseDic:road7th.data::DictionaryData",
});
