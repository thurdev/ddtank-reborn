// Gerado de `littleGame/model/LittlePlayer.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { LittleLiving } from "./LittleLiving";
import { LittleLivingEvent } from "../events/LittleLivingEvent";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class LittlePlayer extends LittleLiving {
  declare _playerInfo: PlayerInfo;

  constructor(playerInfo: PlayerInfo, id: number, x: number, y: number, type: number) {
    id |= 0; x |= 0; y |= 0; type |= 0;
    var $pre__playerInfo: PlayerInfo = null;
    $pre__playerInfo = playerInfo;
    super(...$pre(new.target, { "_playerInfo": $pre__playerInfo }, [id, x, y, type]) as [any, any, any, any]);
  }

  get playerInfo(): PlayerInfo {
    return this._playerInfo;
  }

  get isPlayer(): boolean {
    return true;
  }

  toString(): string {
    return "LittlePlayer_" + this._playerInfo.NickName;
  }

  set headType($type: number) {
    $type |= 0;
    this.dispatchEvent(new LittleLivingEvent(LittleLivingEvent.HeadChanged, $type));
  }

}
$class(LittlePlayer, "littleGame.model.LittlePlayer", {
  fields(this: LittlePlayer) {
    this._playerInfo ??= null;
  },
  describe: "a:playerInfo:ddt.data.player::PlayerInfo:readonly;a:isPlayer:Boolean:readonly;a:headType:int:writeonly",
});
