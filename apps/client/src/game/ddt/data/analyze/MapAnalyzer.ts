// Gerado de `ddt/data/analyze/MapAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { MapInfo } from "../map/MapInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class MapAnalyzer extends DataAnalyzer {
  declare list: MapInfo[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: MapInfo = null;
    var _loc2_: XML = new XML(param1);
    this.list = [];
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new MapInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        if (_loc5_.Name != "") {
          _loc5_.canSelect = _loc5_.ID <= 2000;
          this.list.push(_loc5_);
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
$class(MapAnalyzer, "ddt.data.analyze.MapAnalyzer", {
  fields(this: MapAnalyzer) {
    this.list ??= null;
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data.map::MapInfo>",
});
