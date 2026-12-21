// Gerado de `totem/data/HonorUpDataAnalyz.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { HonorUpDataVo } from "./HonorUpDataVo";

export class HonorUpDataAnalyz extends DataAnalyzer {
  declare _dataList: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: number = 0;
    var _loc4_: HonorUpDataVo = null;
    var _loc5_: XML = new XML(param1);
    this._dataList = [];
    if (_loc5_.attribute("value").toString() == "true") {
      _loc2_ = _loc5_.descendants("item");
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        _loc4_ = new HonorUpDataVo();
        _loc4_.index = int(_loc2_[_loc3_].attribute("ID"));
        _loc4_.honor = int(_loc2_[_loc3_].attribute("AddHonor"));
        _loc4_.money = int(_loc2_[_loc3_].attribute("NeedMoney"));
        this._dataList.push(_loc4_);
        _loc3_++;
      }
      this._dataList.sortOn("index", Array.NUMERIC);
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc5_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeError();
    }
  }

  get dataList(): any[] {
    return this._dataList;
  }

}
$class(HonorUpDataAnalyz, "totem.data.HonorUpDataAnalyz", {
  fields(this: HonorUpDataAnalyz) {
    this._dataList ??= null;
  },
  describe: "a:dataList:Array:readonly",
});
