// Gerado de `tofflist/analyze/TofflistListAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $toXML, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { TofflistListData } from "../data/TofflistListData";
import { TofflistPlayerInfo } from "../data/TofflistPlayerInfo";
import { TofflistConsortiaData } from "../data/TofflistConsortiaData";
import { TofflistConsortiaInfo } from "../data/TofflistConsortiaInfo";
import { describeType } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class TofflistListAnalyzer extends DataAnalyzer {
  declare data: TofflistListData;
  declare _xml: XML;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: TofflistPlayerInfo = null;
    var _loc5_: XML = null;
    var _loc6_: number = 0;
    var _loc7_: TofflistConsortiaData = null;
    var _loc8_: TofflistConsortiaInfo = null;
    var _loc9_: TofflistPlayerInfo = null;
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
        _loc7_ = new TofflistConsortiaData();
        _loc8_ = new TofflistConsortiaInfo();
        ObjectUtils.copyPorpertiesByXML(_loc8_, _loc3_[_loc6_]);
        _loc7_.consortiaInfo = _loc8_;
        if (_loc3_[_loc6_].children().length() > 0) {
          _loc9_ = new TofflistPlayerInfo();
          _loc9_.beginChanges();
          ObjectUtils.copyPorpertiesByXML(_loc9_, _loc3_[_loc6_].child("Item")[0]);
          _loc9_.commitChanges();
          _loc7_.playerInfo = _loc9_;
          _loc2_.push(_loc7_);
        }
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
$class(TofflistListAnalyzer, "tofflist.analyze.TofflistListAnalyzer", {
  fields(this: TofflistListAnalyzer) {
    this.data ??= null;
    this._xml ??= null;
  },
  describe: "v:data:tofflist.data::TofflistListData",
});
