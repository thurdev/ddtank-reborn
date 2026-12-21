// Gerado de `ddt/data/analyze/SuitTempleteAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { SuitTemplateInfo } from "../goods/SuitTemplateInfo";
import { describeType } from "@ddt/flash/utils/functions";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class SuitTempleteAnalyzer extends DataAnalyzer {
  declare _list: Dictionary;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: XML = null;
    var _loc4_: number = 0;
    var _loc5_: SuitTemplateInfo = null;
    this._list = new Dictionary();
    var _loc6_: XML = new XML(param1);
    if (_loc6_.attribute("value").toString() == "true") {
      _loc2_ = _loc6_.descendants("item");
      _loc3_ = describeType(new SuitTemplateInfo());
      _loc4_ = 0;
      while (_loc4_ < _loc2_.length()) {
        _loc5_ = new SuitTemplateInfo();
        ObjectUtils.copyPorpertiesByXML(_loc5_, _loc2_[_loc4_]);
        this._list.set(_loc5_.SuitId, _loc5_);
        _loc4_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc6_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  get list(): Dictionary {
    return this._list;
  }

}
$class(SuitTempleteAnalyzer, "ddt.data.analyze.SuitTempleteAnalyzer", {
  fields(this: SuitTempleteAnalyzer) {
    this._list ??= null;
  },
  describe: "a:list:flash.utils::Dictionary:readonly",
});
