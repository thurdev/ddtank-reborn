// Gerado de `consortion/data/ConsortiaDiplomatismInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { ConsortiaInfo } from "../../ddt/data/ConsortiaInfo";

export class ConsortiaDiplomatismInfo extends ConsortiaInfo {
  declare ID: number;

  constructor() {
    super();
  }

}
$class(ConsortiaDiplomatismInfo, "consortion.data.ConsortiaDiplomatismInfo", {
  fields(this: ConsortiaDiplomatismInfo) {
    this.ID ??= 0;
  },
  describe: "v:ID:int",
});
