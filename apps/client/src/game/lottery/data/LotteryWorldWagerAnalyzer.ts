// Gerado de `lottery/data/LotteryWorldWagerAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";

export class LotteryWorldWagerAnalyzer extends DataAnalyzer {
  declare worldWager: number;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.worldWager = Number(_loc2_.child("Bonus").attribute("sum"));
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(LotteryWorldWagerAnalyzer, "lottery.data.LotteryWorldWagerAnalyzer", {
  fields(this: LotteryWorldWagerAnalyzer) {
    this.worldWager ??= NaN;
  },
  describe: "v:worldWager:Number",
});
