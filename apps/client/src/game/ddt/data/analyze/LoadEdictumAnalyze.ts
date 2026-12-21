// Gerado de `ddt/data/analyze/LoadEdictumAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DictionaryData } from "../../../road7th/data/DictionaryData";

export class LoadEdictumAnalyze extends DataAnalyzer {
  declare edictumDataList: DictionaryData;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc4_: number = 0;
    var _loc5_: any = null;
    this.edictumDataList = new DictionaryData();
    var _loc2_: XML = new XML(param1);
    var _loc3_: XMLList = _loc2_.descendants("Item");
    if (_loc2_.attribute("value").toString() == "true") {
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new Object();
        $dset(_loc5_, "id", _loc3_[_loc4_].attribute("ID").toString());
        $dset(_loc5_, "Title", _loc3_[_loc4_].attribute("Title").toString());
        $dset(_loc5_, "Text", _loc3_[_loc4_].attribute("Text").toString());
        $dset(_loc5_, "IsExist", _loc3_[_loc4_].attribute("IsExist").toString());
        this.edictumDataList.set(_loc5_["id"], _loc5_);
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
$class(LoadEdictumAnalyze, "ddt.data.analyze.LoadEdictumAnalyze", {
  fields(this: LoadEdictumAnalyze) {
    this.edictumDataList ??= null;
  },
  describe: "v:edictumDataList:road7th.data::DictionaryData",
});
