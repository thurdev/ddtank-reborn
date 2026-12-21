// Gerado de `cityWide/CityWideEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { PlayerInfo } from "../ddt/data/player/PlayerInfo";

export class CityWideEvent extends Event {
  declare _playerInfo: PlayerInfo;

  static readonly ONS_PLAYERINFO: string = "ons_playerInfo";

  constructor(param1: string, param2: PlayerInfo = null, param3: boolean = false, param4: boolean = false) {
    super(param1, param3, param4);
    $init(this);
    this._playerInfo = param2;
  }

  get playerInfo(): PlayerInfo {
    return this._playerInfo;
  }

}
$class(CityWideEvent, "cityWide.CityWideEvent", {
  fields(this: CityWideEvent) {
    this._playerInfo ??= null;
  },
  describe: "a:playerInfo:ddt.data.player::PlayerInfo:readonly",
});
