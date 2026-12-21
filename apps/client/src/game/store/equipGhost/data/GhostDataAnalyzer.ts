// Gerado de `store/equipGhost/data/GhostDataAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { GhostData } from "./GhostData";

export class GhostDataAnalyzer extends DataAnalyzer {
  declare _dataList: GhostData[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: any = null;
    var _loc3_: any = null;
    var _loc4_: number = 0;
    var _loc5_: XML = new XML(param1);
    if (_loc5_.attribute("value").toString() == "true") {
      _loc3_ = _loc5_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        (_loc2_ = new GhostData()).parseXML(_loc3_[_loc4_]);
        this._dataList.push(_loc2_);
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc5_.attribute("message"));
      this.onAnalyzeError();
    }
  }

  get data(): GhostData[] {
    return this._dataList;
  }

}
$class(GhostDataAnalyzer, "store.equipGhost.data.GhostDataAnalyzer", {
  fields(this: GhostDataAnalyzer) {
    this._dataList ??= null;
    this._dataList = [];
  },
  describe: "a:data:__AS3__.vec::Vector.<store.equipGhost.data::GhostData>:readonly",
});
