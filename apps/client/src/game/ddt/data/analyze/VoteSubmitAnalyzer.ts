// Gerado de `ddt/data/analyze/VoteSubmitAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";

export class VoteSubmitAnalyzer extends DataAnalyzer {
  declare result: string;

  static readonly FILENAME: string = "vote.xml";

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    if (param1 != -1) {
      this.result = param1;
      this.onAnalyzeComplete();
    }
    else {
      this.onAnalyzeError();
      this.onAnalyzeComplete();
    }
  }

}
$class(VoteSubmitAnalyzer, "ddt.data.analyze.VoteSubmitAnalyzer", {
  fields(this: VoteSubmitAnalyzer) {
    this.result = "";
  },
  describe: "v:result:String",
});
