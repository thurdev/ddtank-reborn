// Gerado de `tofflist/analyze/TofflistListTwoAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { TofflistListData } from "../data/TofflistListData";
import { TofflistPlayerInfo } from "../data/TofflistPlayerInfo";
import { describeType } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class TofflistListTwoAnalyzer extends DataAnalyzer {
  declare _xml: XML;
  declare data: TofflistListData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: TofflistPlayerInfo = null;
    var _loc5_: XML = null;
    var _loc6_: number = 0;
    var _loc7_: TofflistPlayerInfo = null;
    this._xml = new XML(param1);
    var _loc2_: any[] = new Array();
    this.data = new TofflistListData();
    this.data.lastUpdateTime = String(this._xml.attribute("date"));
    if (this._xml.attribute("value").toString() == "true") {
      _loc3_ = $toXML(this._xml).descendants("Item");
      _loc4_ = new TofflistPlayerInfo();
      _loc5_ = describeType(_loc4_);
      _loc6_ = 0;
      while (_loc6_ < _loc3_.length()) {
        _loc7_ = new TofflistPlayerInfo();
        _loc7_.beginChanges();
        ObjectUtils.copyPorpertiesByXML(_loc7_, _loc3_[_loc6_]);
        _loc7_.commitChanges();
        _loc2_.push(_loc7_);
        _loc6_++;
      }
      this.data.list = _loc2_;
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(TofflistListTwoAnalyzer, "tofflist.analyze.TofflistListTwoAnalyzer", {
  fields(this: TofflistListTwoAnalyzer) {
    this._xml ??= null;
    this.data ??= null;
  },
  describe: "v:data:tofflist.data::TofflistListData",
});
