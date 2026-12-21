// Gerado de `ddt/data/analyze/RegisterAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";

export class RegisterAnalyzer extends DataAnalyzer {
  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    var _loc2_: XML = new XML(param1);
    var _loc3_: string = String(_loc2_.attribute("value"));
    this.message = String(_loc2_.attribute("message"));
    if (_loc3_ == "true") {
      this.onAnalyzeComplete();
    }
    else {
      this.onAnalyzeError();
    }
  }

}
$class(RegisterAnalyzer, "ddt.data.analyze.RegisterAnalyzer");
