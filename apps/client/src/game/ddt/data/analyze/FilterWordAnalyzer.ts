// Gerado de `ddt/data/analyze/FilterWordAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { Base64 } from "../../../com/hurlant/util/Base64";

export class FilterWordAnalyzer extends DataAnalyzer {
  declare words: any[];
  declare serverWords: any[];
  declare unableChar: string;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: string = Base64.decode(String(param1));
    var _loc3_: any[] = _loc2_.toLocaleLowerCase().split("\n");
    if (_loc3_) {
      if (_loc3_[0]) {
        this.unableChar = _loc3_[0];
      }
      if (_loc3_[1]) {
        this.words = _loc3_[1].split("|");
      }
      if (_loc3_[2]) {
        this.serverWords = _loc3_[2].split("|");
      }
    }
    this.onAnalyzeComplete();
  }

}
$class(FilterWordAnalyzer, "ddt.data.analyze.FilterWordAnalyzer", {
  fields(this: FilterWordAnalyzer) {
    this.words ??= null;
    this.serverWords ??= null;
    this.unableChar ??= null;
    this.words = [];
    this.serverWords = [];
  },
  describe: "v:words:Array;v:serverWords:Array;v:unableChar:String",
});
