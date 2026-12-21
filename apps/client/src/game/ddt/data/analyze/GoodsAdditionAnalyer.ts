// Gerado de `ddt/data/analyze/GoodsAdditionAnalyer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";

export class GoodsAdditionAnalyer extends DataAnalyzer {
  declare _xml: XML;
  declare _additionArr: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: number = 0;
    var _loc4_: any = null;
    this._additionArr = new Array();
    this._xml = new XML(param1);
    var _loc2_: XMLList = this._xml.child("Item");
    if (this._xml.attribute("value").toString() == "true") {
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        _loc4_ = new Object();
        _loc4_.ItemCatalog = int(_loc2_[_loc3_].attribute("ItemCatalog"));
        _loc4_.SubCatalog = int(_loc2_[_loc3_].attribute("SubCatalog"));
        _loc4_.StrengthenLevel = int(_loc2_[_loc3_].attribute("StrengthenLevel"));
        _loc4_.FailtureTimes = int(_loc2_[_loc3_].attribute("FailtureTimes"));
        _loc4_.PropertyPlus = int(_loc2_[_loc3_].attribute("PropertyPlus"));
        _loc4_.SuccessRatePlus = int(_loc2_[_loc3_].attribute("SuccessRatePlus"));
        this._additionArr.push(_loc4_);
        _loc3_++;
      }
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(this._xml.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

  get additionArr(): any[] {
    return this._additionArr;
  }

}
$class(GoodsAdditionAnalyer, "ddt.data.analyze.GoodsAdditionAnalyer", {
  fields(this: GoodsAdditionAnalyer) {
    this._xml ??= null;
    this._additionArr ??= null;
  },
  describe: "a:additionArr:Array:readonly",
});
