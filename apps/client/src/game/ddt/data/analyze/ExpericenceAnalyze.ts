// Gerado de `ddt/data/analyze/ExpericenceAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, XMLList, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";

export class ExpericenceAnalyze extends DataAnalyzer {
  declare expericence: any[];
  declare HP: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc3_: XMLList = null;
    var _loc4_: number = 0;
    var _loc2_: XML = new XML(param1);
    this.expericence = [];
    this.HP = [];
    if (_loc2_.attribute("value").toString() == "true") {
      _loc3_ = _loc2_.descendants("Item");
      _loc4_ = 0;
      while (_loc4_ < _loc3_.length()) {
        this.expericence.push(int(_loc3_[_loc4_].attribute("GP")));
        this.HP.push(int(_loc3_[_loc4_].attribute("Blood")));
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
$class(ExpericenceAnalyze, "ddt.data.analyze.ExpericenceAnalyze", {
  fields(this: ExpericenceAnalyze) {
    this.expericence ??= null;
    this.HP ??= null;
  },
  describe: "v:expericence:Array;v:HP:Array",
});
