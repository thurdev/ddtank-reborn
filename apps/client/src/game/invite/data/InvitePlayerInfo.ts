// Gerado de `invite/data/InvitePlayerInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class InvitePlayerInfo extends PlayerInfo {
  declare invited: boolean;

  constructor() {
    super();
  }

}
$class(InvitePlayerInfo, "invite.data.InvitePlayerInfo", {
  fields(this: InvitePlayerInfo) {
    this.invited = false;
  },
  describe: "v:invited:Boolean",
});
