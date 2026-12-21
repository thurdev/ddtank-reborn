// Gerado de `ddt/data/analyze/MyClubEventAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";

export class MyClubEventAnalyzer extends DataAnalyzer {
  declare list: any[];

  constructor(param1: Function) {
    super(param1);
  }

}
$class(MyClubEventAnalyzer, "ddt.data.analyze.MyClubEventAnalyzer", {
  fields(this: MyClubEventAnalyzer) {
    this.list ??= null;
  },
  describe: "v:list:Array",
});
