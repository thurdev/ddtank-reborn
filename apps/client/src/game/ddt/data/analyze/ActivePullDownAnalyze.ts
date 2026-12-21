// Gerado de `ddt/data/analyze/ActivePullDownAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";

export class ActivePullDownAnalyze extends DataAnalyzer {
  declare result: string;

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    this.result = param1;
    this.onAnalyzeComplete();
  }

}
$class(ActivePullDownAnalyze, "ddt.data.analyze.ActivePullDownAnalyze", {
  fields(this: ActivePullDownAnalyze) {
    this.result ??= null;
  },
  describe: "v:result:String",
});
