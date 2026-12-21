// Gerado de `ddt/data/player/LikeFriendInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BasePlayer } from "./BasePlayer";

export class LikeFriendInfo extends BasePlayer {
  declare isSelected: boolean;

  constructor() {
    super();
  }

}
$class(LikeFriendInfo, "ddt.data.player.LikeFriendInfo", {
  fields(this: LikeFriendInfo) {
    this.isSelected ??= false;
  },
  describe: "v:isSelected:Boolean",
});
