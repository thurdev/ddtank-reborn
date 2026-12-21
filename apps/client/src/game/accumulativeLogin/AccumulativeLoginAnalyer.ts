// Gerado de `accumulativeLogin/AccumulativeLoginAnalyer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { AccumulativeLoginRewardData } from "./data/AccumulativeLoginRewardData";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";

export class AccumulativeLoginAnalyer extends DataAnalyzer {
  declare _accumulativeloginDataDic: Dictionary;

  constructor(param1: Function) {
    super(param1);
    this._accumulativeloginDataDic = new Dictionary();
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: any[] = null;
    var _loc5_: number = 0;
    var _loc6_: AccumulativeLoginRewardData = null;
    var _loc7_: AccumulativeLoginRewardData = null;
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = new Array();
      _loc5_ = 0;
      while (_loc5_ < _loc3_.length()) {
        _loc7_ = new AccumulativeLoginRewardData();
        ObjectUtils.copyPorpertiesByXML(_loc7_, _loc3_[_loc5_]);
        _loc4_.push(_loc7_);
        _loc5_++;
      }
      for (_loc6_ of $each(_loc4_)) {
        if (!this._accumulativeloginDataDic.get(_loc6_.Count)) {
          this._accumulativeloginDataDic.set(_loc6_.Count, new Array());
        }
        this._accumulativeloginDataDic.get(_loc6_.Count).push(_loc6_);
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeError();
    }
  }

  get accumulativeloginDataDic(): Dictionary {
    return this._accumulativeloginDataDic;
  }

}
$class(AccumulativeLoginAnalyer, "accumulativeLogin.AccumulativeLoginAnalyer", {
  fields(this: AccumulativeLoginAnalyer) {
    this._accumulativeloginDataDic ??= null;
  },
  describe: "a:accumulativeloginDataDic:flash.utils::Dictionary:readonly",
});
