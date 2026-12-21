// Gerado de `ddt/data/analyze/GoodCategoryAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { CateCoryInfo } from "../goods/CateCoryInfo";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class GoodCategoryAnalyzer extends DataAnalyzer {
  declare list: CateCoryInfo[];
  declare _xml: XML;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XMLList = null;
    var _loc3_: number = 0;
    var _loc4_: CateCoryInfo = null;
    this._xml = new XML(param1);
    if (this._xml.attribute("value").toString() == "true") {
      this.list = [];
      _loc2_ = this._xml.descendants("Item");
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        _loc4_ = new CateCoryInfo();
        ObjectUtils.copyPorpertiesByXML(_loc4_, _loc2_[_loc3_]);
        this.list.push(_loc4_);
        _loc3_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
    }
  }

}
$class(GoodCategoryAnalyzer, "ddt.data.analyze.GoodCategoryAnalyzer", {
  fields(this: GoodCategoryAnalyzer) {
    this.list ??= null;
    this._xml ??= null;
  },
  describe: "v:list:__AS3__.vec::Vector.<ddt.data.goods::CateCoryInfo>",
});
