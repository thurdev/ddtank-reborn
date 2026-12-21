// Gerado de `giftSystem/analyze/RecordAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { RecordInfo } from "../data/RecordInfo";
import { RecordItemInfo } from "../data/RecordItemInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class RecordAnalyzer extends DataAnalyzer {
  declare _info: RecordInfo;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc5_: RecordItemInfo = null;
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this._info = new RecordInfo();
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        _loc5_ = new RecordItemInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc3_[_loc4_]);
        this._info.recordList.push(_loc5_);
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

  get info(): RecordInfo {
    return this._info;
  }

}
$class(RecordAnalyzer, "giftSystem.analyze.RecordAnalyzer", {
  fields(this: RecordAnalyzer) {
    this._info ??= null;
  },
  describe: "a:info:giftSystem.data::RecordInfo:readonly",
});
