// Gerado de `ddt/data/analyze/LikeFriendAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { LikeFriendInfo } from "../player/LikeFriendInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class LikeFriendAnalyzer extends DataAnalyzer {
  declare likeFriendList: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: number = 0;
    var _loc5_: LikeFriendInfo = null;
    this.likeFriendList = new Array();
    var _loc2_: XML = new XML(param1);
    var _loc3_: XMLList = _loc2_.descendants("Item");
    if (_loc2_.attribute("value").toString() == "true") {
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new LikeFriendInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this.likeFriendList.push(_loc5_);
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
$class(LikeFriendAnalyzer, "ddt.data.analyze.LikeFriendAnalyzer", {
  fields(this: LikeFriendAnalyzer) {
    this.likeFriendList ??= null;
  },
  describe: "v:likeFriendList:Array",
});
