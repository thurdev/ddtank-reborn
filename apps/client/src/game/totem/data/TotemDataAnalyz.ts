// Gerado de `totem/data/TotemDataAnalyz.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { TotemDataVo } from "./TotemDataVo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class TotemDataAnalyz extends DataAnalyzer {
  declare _dataList: any;
  declare _dataList2: any;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: number = 0;
    var _loc4_: TotemDataVo = null;
    this._dataList = {};
    this._dataList2 = {};
    var _loc5_: XML = new XML(param1);
    if (_loc5_.attribute("value").toString() == "true") {
      _loc2_ = _loc5_.descendants("item");
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        _loc4_ = new TotemDataVo();
        ObjectUtils.copyPorpertiesByXML(_loc4_, _loc2_[_loc3_]);
        $dset(this._dataList, _loc4_.ID, _loc4_);
        $dset(this._dataList2, _loc4_.Point, _loc4_);
        _loc3_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc5_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeError();
    }
  }

  get dataList(): any {
    return this._dataList;
  }

  get dataList2(): any {
    return this._dataList2;
  }

}
$class(TotemDataAnalyz, "totem.data.TotemDataAnalyz", {
  fields(this: TotemDataAnalyz) {
    this._dataList ??= null;
    this._dataList2 ??= null;
  },
  describe: "a:dataList:Object:readonly;a:dataList2:Object:readonly",
});
