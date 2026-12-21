// Gerado de `consortion/data/ConsortionPollInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ConsortionPollInfo {
  declare pollName: string;
  declare pollCount: number;
  declare pollID: number;

  constructor() {
    $init(this);
  }

}
$class(ConsortionPollInfo, "consortion.data.ConsortionPollInfo", {
  fields(this: ConsortionPollInfo) {
    this.pollName ??= null;
    this.pollCount ??= 0;
    this.pollID ??= 0;
  },
  describe: "v:pollName:String;v:pollCount:int;v:pollID:int",
});
