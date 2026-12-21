// Gerado de `ddt/data/SignAwardInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class SignAwardInfo {
  declare date: Date;
  declare needCount: number;

  constructor() {
    $init(this);
  }

}
$class(SignAwardInfo, "ddt.data.SignAwardInfo", {
  fields(this: SignAwardInfo) {
    this.date ??= null;
    this.needCount = 0;
    this.date = new Date();
  },
  describe: "v:date:Date;v:needCount:int",
});
