// Gerado de `tofflist/analyze/RankInfoAnalyz.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { RankInfo } from "../data/RankInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class RankInfoAnalyz extends DataAnalyzer {
  declare _xml: XML;
  declare info: RankInfo;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    this._xml = new XML(param1);
    if (this._xml.attribute("value").toString() == "true") {
      _loc2_ = $toXML(this._xml).descendants("Item");
      this.info = new RankInfo();
      ObjectUtils.copyPorpertiesByXML(this.info, _loc2_[0]);
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(RankInfoAnalyz, "tofflist.analyze.RankInfoAnalyz", {
  fields(this: RankInfoAnalyz) {
    this._xml ??= null;
    this.info ??= null;
  },
  describe: "v:info:tofflist.data::RankInfo",
});
