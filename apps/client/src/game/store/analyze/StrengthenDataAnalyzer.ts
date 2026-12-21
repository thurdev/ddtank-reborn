// Gerado de `store/analyze/StrengthenDataAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import { Dictionary } from "@ddt/flash/utils/Dictionary";

export class StrengthenDataAnalyzer extends DataAnalyzer {
  declare _strengthData: Dictionary[];
  declare _xml: XML;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    this._xml = new XML(param1);
    this.initData();
    var _loc2_: XMLList = this._xml.child("Item");
    if (this._xml.attribute("value").toString() == "true") {
      _loc3_ = 0;
      while (_loc3_ < _loc2_.length()) {
        _loc4_ = int(_loc2_[_loc3_].attribute("TemplateID"));
        _loc5_ = int(_loc2_[_loc3_].attribute("StrengthenLevel"));
        _loc6_ = int(_loc2_[_loc3_].attribute("Data"));
        this._strengthData[_loc5_].set(_loc4_, _loc6_);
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

  initData(): void {
    var _loc2_: Dictionary = null;
    this._strengthData = [];
    var _loc1_: number = 0;
    while (_loc1_ <= 12) {
      _loc2_ = new Dictionary();
      this._strengthData.push(_loc2_);
      _loc1_++;
    }
  }

}
$class(StrengthenDataAnalyzer, "store.analyze.StrengthenDataAnalyzer", {
  fields(this: StrengthenDataAnalyzer) {
    this._strengthData ??= null;
    this._xml ??= null;
  },
  describe: "v:_strengthData:__AS3__.vec::Vector.<flash.utils::Dictionary>",
});
