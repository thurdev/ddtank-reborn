// Gerado de `ddt/data/player/CivilPlayerInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import type { PlayerInfo } from "./PlayerInfo";

export class CivilPlayerInfo extends EventDispatcher {
  declare _info: PlayerInfo;
  declare MarryInfoID: number;
  declare IsPublishEquip: boolean;
  declare Introduction: string;
  declare IsConsortia: boolean;
  declare UserId: number;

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
$class(CivilPlayerInfo, "ddt.data.player.CivilPlayerInfo", {
  fields(this: CivilPlayerInfo) {
    this._info ??= null;
    this.MarryInfoID ??= 0;
    this.IsPublishEquip ??= false;
    this.Introduction ??= null;
    this.IsConsortia ??= false;
    this.UserId ??= NaN;
  },
  describe: "v:MarryInfoID:int;v:IsPublishEquip:Boolean;v:Introduction:String;v:IsConsortia:Boolean;v:UserId:Number;a:info:ddt.data.player::PlayerInfo:readwrite",
});
