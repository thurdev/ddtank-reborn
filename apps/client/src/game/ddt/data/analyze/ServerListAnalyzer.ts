// Gerado de `ddt/data/analyze/ServerListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { ServerInfo } from "../ServerInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

//import flash.external.ExternalInterface;
export class ServerListAnalyzer extends DataAnalyzer {
  declare list: ServerInfo[];
  declare agentId: number;
  declare zoneName: string;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: ServerInfo = null;
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.agentId = int(_loc2_.attribute("agentId"));
      this.zoneName = String(_loc2_.attribute("AreaName"));
      this.message = String(_loc2_.attribute("message"));
      _loc3_ = _loc2_.descendants("Item");
      this.list = [];
      if (_loc3_.length() > 0) {
        _loc4_ = 0;
        while (_loc4_ < _loc3_.length()) {
          _loc5_ = new ServerInfo();
          ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
          _loc5_.Port = _loc5_.Port + 69;
          this.list.push(_loc5_);
          //ExternalInterface.call("console.log", "Port", _loc5_.Port);
          _loc4_++;
        }
        this.onAnalyzeComplete();
      }
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
    }
  }

}
$class(ServerListAnalyzer, "ddt.data.analyze.ServerListAnalyzer", {
  fields(this: ServerListAnalyzer) {
    this.list ??= null;
    this.agentId ??= 0;
    this.zoneName ??= null;
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data::ServerInfo>;v:agentId:int;v:zoneName:String",
});
