// Gerado de `ddt/data/analyze/BadgeInfoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BadgeInfo } from "../../../consortion/data/BadgeInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class BadgeInfoAnalyzer extends DataAnalyzer {
  declare list: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc6_: BadgeInfo = null;
    var _loc2_: XML = new XML(param1);
    var _loc3_: XMLList = _loc2_.descendants("item");
    var _loc4_: number = _loc3_.length();
    var _loc5_: number = 0;
    while (_loc5_ < _loc4_) {
      _loc6_ = new BadgeInfo();
      ObjectUtils.copyPorpertiesByXML(_loc6_, _loc3_[_loc5_]);
      this.list.set(_loc6_.BadgeID, _loc6_);
      _loc5_++;
    }
    this.onAnalyzeComplete();
  }

}
$class(BadgeInfoAnalyzer, "ddt.data.analyze.BadgeInfoAnalyzer", {
  fields(this: BadgeInfoAnalyzer) {
    this.list ??= null;
    this.list = new Dictionary();
  },
  describe: "v:list:flash.utils::Dictionary",
});
