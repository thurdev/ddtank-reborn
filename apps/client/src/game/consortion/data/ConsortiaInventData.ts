// Gerado de `consortion/data/ConsortiaInventData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class ConsortiaInventData {
  declare ConsortiaName: string;
  declare ConsortiaID: number;
  declare InviteID: number;
  declare InviteName: string;
  declare Repute: number;
  declare UserID: number;
  declare UserName: string;
  declare ID: number;

  constructor() {
    $init(this);
  }

}
$class(ConsortiaInventData, "consortion.data.ConsortiaInventData", {
  fields(this: ConsortiaInventData) {
    this.ConsortiaName ??= null;
    this.ConsortiaID ??= 0;
    this.InviteID ??= 0;
    this.InviteName ??= null;
    this.Repute ??= 0;
    this.UserID ??= 0;
    this.UserName ??= null;
    this.ID ??= 0;
  },
  describe: "v:ConsortiaName:String;v:ConsortiaID:int;v:InviteID:int;v:InviteName:String;v:Repute:int;v:UserID:int;v:UserName:String;v:ID:int",
});
