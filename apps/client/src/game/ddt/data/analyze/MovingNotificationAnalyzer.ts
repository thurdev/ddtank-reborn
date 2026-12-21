// Gerado de `ddt/data/analyze/MovingNotificationAnalyzer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";

export class MovingNotificationAnalyzer extends DataAnalyzer {
  declare list: any[];

  constructor(param1: Function) {
    super(param1);
  }

  analyze(param1: any): void {
    this.list = String(param1).split("\r\n");
    var _loc2_: number = 0;
    while (_loc2_ < this.list.length) {
      this.list[_loc2_] = this.list[_loc2_].replace("\\r", "\r");
      this.list[_loc2_] = this.list[_loc2_].replace("\\n", "\n");
      _loc2_++;
    }
    this.onAnalyzeComplete();
  }

}
$class(MovingNotificationAnalyzer, "ddt.data.analyze.MovingNotificationAnalyzer", {
  fields(this: MovingNotificationAnalyzer) {
    this.list ??= null;
    this.list = [];
  },
  describe: "v:list:Array",
});
