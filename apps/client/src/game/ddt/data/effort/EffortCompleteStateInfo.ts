// Gerado de `ddt/data/effort/EffortCompleteStateInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EffortCompleteStateInfo {
  declare ID: number;
  declare CompletedDate: Date;

  constructor() {
    $init(this);
  }

}
$class(EffortCompleteStateInfo, "ddt.data.effort.EffortCompleteStateInfo", {
  fields(this: EffortCompleteStateInfo) {
    this.ID ??= 0;
    this.CompletedDate ??= null;
  },
  describe: "v:ID:int;v:CompletedDate:Date",
});
