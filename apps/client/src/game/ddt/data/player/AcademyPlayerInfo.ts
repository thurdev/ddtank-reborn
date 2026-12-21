// Gerado de `ddt/data/player/AcademyPlayerInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import type { PlayerInfo } from "./PlayerInfo";

export class AcademyPlayerInfo extends EventDispatcher {
  declare _info: PlayerInfo;
  declare Introduction: string;
  declare IsPublishEquip: boolean;

  constructor() {
    super();
    $init(this);
  }

  set info(param1: PlayerInfo) {
    this._info = param1;
  }

  get info(): PlayerInfo {
    return this._info;
  }

}
$class(AcademyPlayerInfo, "ddt.data.player.AcademyPlayerInfo", {
  fields(this: AcademyPlayerInfo) {
    this._info ??= null;
    this.Introduction ??= null;
    this.IsPublishEquip ??= false;
  },
  describe: "v:Introduction:String;v:IsPublishEquip:Boolean;a:info:ddt.data.player::PlayerInfo:readwrite",
});
