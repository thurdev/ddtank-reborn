// Gerado de `ddt/data/socket/GameRoomPackageType.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GameRoomPackageType {
  static readonly GAME_ROOM_CREATE: number = 0;
  static readonly GAME_ROOM_LOGIN: number = 1;
  static readonly GAME_ROOM_SETUP_CHANGE: number = 2;
  static readonly GAME_ROOM_KICK: number = 3;
  static readonly GAME_ROOM_ADDPLAYER: number = 4;
  static readonly GAME_ROOM_REMOVEPLAYER: number = 5;
  static readonly GAME_TEAM: number = 6;
  static readonly GAME_START: number = 7;
  static readonly ROOMLIST_UPDATE: number = 9;
  static readonly GAME_ROOM_UPDATE_PLACE: number = 10;
  static readonly GAME_PICKUP_CANCEL: number = 11;
  static readonly GAME_PICKUP_STYLE: number = 12;
  static readonly GAME_PICKUP_WAIT: number = 13;
  static readonly ROOM_PASS: number = 14;
  static readonly GAME_PLAYER_STATE_CHANGE: number = 15;
  static readonly PASSED_WARRIORSARENA_10: number = 34;
  static readonly No_WARRIORSARENA_TICKET: number = 35;
  static readonly LAST_MISSION_FOR_WARRIORSARENA: number = 33;

  constructor() {
    $init(this);
  }

}
$class(GameRoomPackageType, "ddt.data.socket.GameRoomPackageType");
