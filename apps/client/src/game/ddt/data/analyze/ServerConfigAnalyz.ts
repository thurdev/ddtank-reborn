// Gerado de `ddt/data/analyze/ServerConfigAnalyz.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";
import { ServerConfigInfo } from "../ServerConfigInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class ServerConfigAnalyz extends DataAnalyzer {
  declare serverConfigInfoList: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: ServerConfigInfo = null;
    this.serverConfigInfoList = new DictionaryData();
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new ServerConfigInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this.serverConfigInfoList.add(_loc5_.Name, _loc5_);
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
$class(ServerConfigAnalyz, "ddt.data.analyze.ServerConfigAnalyz", {
  fields(this: ServerConfigAnalyz) {
    this.serverConfigInfoList ??= null;
  },
  describe: "v:serverConfigInfoList:road7th.data::DictionaryData",
});
