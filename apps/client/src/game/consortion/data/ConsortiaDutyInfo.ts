// Gerado de `consortion/data/ConsortiaDutyInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ConsortiaDutyInfo {
  declare DutyID: number;
  declare ConsortiaID: number;
  declare DutyName: string;
  declare Right: number;
  declare Level: number;

  constructor() {
    $init(this);
  }

}
$class(ConsortiaDutyInfo, "consortion.data.ConsortiaDutyInfo", {
  fields(this: ConsortiaDutyInfo) {
    this.DutyID ??= 0;
    this.ConsortiaID ??= 0;
    this.DutyName ??= null;
    this.Right ??= 0;
    this.Level ??= 0;
  },
  describe: "v:DutyID:int;v:ConsortiaID:int;v:DutyName:String;v:Right:int;v:Level:int",
});
