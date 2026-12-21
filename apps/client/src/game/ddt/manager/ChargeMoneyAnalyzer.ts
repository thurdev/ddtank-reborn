// Gerado de `ddt/manager/ChargeMoneyAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";

export class ChargeMoneyAnalyzer extends DataAnalyzer {
  declare result: boolean;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XML = new XML(param1);
    if (_loc2_.attribute("value").toString() == "true") {
      this.result = true;
      this.onAnalyzeComplete();
    }
    else {
      this.message = String(_loc2_.attribute("message"));
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(ChargeMoneyAnalyzer, "ddt.manager.ChargeMoneyAnalyzer", {
  fields(this: ChargeMoneyAnalyzer) {
    this.result ??= false;
  },
  describe: "v:result:Boolean",
});
