// Gerado de `ddt/data/analyze/WeekOpenMapAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { OpenMapInfo } from "../map/OpenMapInfo";

export class WeekOpenMapAnalyze extends DataAnalyzer {
  declare list: OpenMapInfo[];

  static readonly PATH: string = "MapServerList.xml";

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: XMLList = null;
    var _loc5_: number = 0;
    var _loc6_: OpenMapInfo = null;
    var _loc2_: XML = new XML(param1);
    var _loc3_: string = String(_loc2_.attribute("value"));
    if (_loc3_ == "true") {
      this.list = [];
      _loc4_ = _loc2_.descendants("Item");
      _loc5_ = 0;
      while (_loc5_ < _loc4_.length()) {
        _loc6_ = new OpenMapInfo();
        _loc6_.maps = String(_loc4_[_loc5_].attribute("OpenMap")).split(",");
        _loc6_.serverID = int(_loc4_[_loc5_].attribute("ServerID"));
        this.list.push(_loc6_);
        _loc5_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
    }
  }

}
$class(WeekOpenMapAnalyze, "ddt.data.analyze.WeekOpenMapAnalyze", {
  fields(this: WeekOpenMapAnalyze) {
    this.list ??= null;
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data.map::OpenMapInfo>",
});
