// Gerado de `road7th/data/PlayerInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class PlayerInfo {
  declare sex: string;
  declare nickname: string;
  declare user: string;

  constructor() {
    $init(this);
  }

}
$class(PlayerInfo, "road7th.data.PlayerInfo", {
  fields(this: PlayerInfo) {
    this.sex = "female";
    this.nickname = "nickname";
    this.user ??= null;
  },
  describe: "v:sex:String;v:nickname:String;v:user:String",
});
