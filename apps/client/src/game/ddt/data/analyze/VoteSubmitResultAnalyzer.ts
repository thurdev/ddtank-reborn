// Gerado de `ddt/data/analyze/VoteSubmitResultAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";

export class VoteSubmitResultAnalyzer extends DataAnalyzer {
  declare result: number;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    this.result = int(param1);
    this.onAnalyzeComplete();
  }

}
$class(VoteSubmitResultAnalyzer, "ddt.data.analyze.VoteSubmitResultAnalyzer", {
  fields(this: VoteSubmitResultAnalyzer) {
    this.result ??= 0;
  },
  describe: "v:result:int",
});
