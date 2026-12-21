// Gerado de `ddt/data/analyze/DungeonAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DungeonInfo } from "../map/DungeonInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class DungeonAnalyzer extends DataAnalyzer {
  declare list: DungeonInfo[];

  static readonly PATH: string = "LoadPVEItems.xml";

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: DungeonInfo = null;
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.list = [];
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new DungeonInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        if (_loc5_.Name != "") {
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
$class(DungeonAnalyzer, "ddt.data.analyze.DungeonAnalyzer", {
  fields(this: DungeonAnalyzer) {
    this.list ??= null;
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data.map::DungeonInfo>",
});
