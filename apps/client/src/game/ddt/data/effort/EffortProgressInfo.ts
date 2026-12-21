// Gerado de `ddt/data/effort/EffortProgressInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EffortProgressInfo {
  declare RecordID: number;
  declare Total: number;

  constructor() {
    $init(this);
  }

}
$class(EffortProgressInfo, "ddt.data.effort.EffortProgressInfo", {
  fields(this: EffortProgressInfo) {
    this.RecordID ??= 0;
    this.Total ??= 0;
  },
  describe: "v:RecordID:int;v:Total:int",
});
