// Gerado de `lanternriddles/data/LanternDataAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { LanternInfo } from "./LanternInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class LanternDataAnalyzer extends DataAnalyzer {
  declare _data: any;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: LanternInfo = null;
    var _loc6_: number = 0;
    var _loc2_: XML = new XML(param1);
    this._data = {};
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new LanternInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        _loc6_ = int(_loc3_[_loc4_].attribute("QuestionID"));
        if (!this._data[_loc6_]) {
          $dset(this._data, _loc6_, _loc5_);
        }
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
  }

  get data(): any {
    return this._data;
  }

}
$class(LanternDataAnalyzer, "lanternriddles.data.LanternDataAnalyzer", {
  fields(this: LanternDataAnalyzer) {
    this._data ??= null;
  },
  describe: "a:data:Object:readonly",
});
