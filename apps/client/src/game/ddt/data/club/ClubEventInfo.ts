// Gerado de `ddt/data/club/ClubEventInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ClubEventInfo {
  declare ID: number;
  declare ConsortiaID: number;
  declare Date: string;
  declare Remark: string;
  declare Type: number;

  constructor() {
    $init(this);
  }

}
$class(ClubEventInfo, "ddt.data.club.ClubEventInfo", {
  fields(this: ClubEventInfo) {
    this.ID ??= 0;
    this.ConsortiaID ??= 0;
    this.Date ??= null;
    this.Remark ??= null;
    this.Type ??= 0;
  },
  describe: "v:ID:int;v:ConsortiaID:int;v:Date:String;v:Remark:String;v:Type:int",
});
