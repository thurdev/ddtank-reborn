// Gerado de `ddt/events/RoomEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class RoomEvent extends Event {
  declare _params: any[];

  static readonly CHANGED: string = "changed";
  static readonly ROOMPLACE_CHANGED: string = "roomplaceChanged";
  static readonly PLAYER_STATE_CHANGED: string = "playerStateChanged";
  static readonly WAITGAMEFAILED: string = "waitgamefailed";
  static readonly WAITGAMERECV: string = "waitgamerecv";
  static readonly WAITGAMECANCEL: string = "waitgamecancel";
  static readonly GAME_MODE_CHANGE: string = "gameModeChange";
  static readonly WAITSEC30: string = "waitSec30";
  static readonly LOADING_PROGRESS: string = "loadingProgress";
  static readonly TEAM_CHANGE: string = "";
  static readonly HOST_LEAVE: string = "Hostleave";
  static readonly ALLOW_CROSS_CHANGE: string = "allowCrossChange";
  static readonly MAP_CHANGED: string = "mapChanged";
  static readonly ADD_PLAYER: string = "addPlayer";
  static readonly REMOVE_PLAYER: string = "removePlayer";
  static readonly STARTED_CHANGED: string = "startedChanged";
  static readonly OPEN_DUNGEON_CHOOSER: string = "openDungeonChooser";
  static readonly MAP_TIME_CHANGED: string = "mapTimeChanged";
  static readonly HARD_LEVEL_CHANGED: string = "hardLevelChanged";
  static readonly PLACE_COUNT_CHANGED: string = "placeCountChanged";
  static readonly TWEENTY_SEC: string = "tweentySec";
  static readonly TURNCOUNT_CHANGED: string = "turncountChanged";
  static readonly ROOM_NAME_CHANGED: string = "roomNameChanged";
  static readonly ROOM_PASS_CHANGED: string = "roomPassChanged";
  static readonly START_LABYRINTH: string = "startLabyrinth";
  static readonly VIEWER_ITEM_INFO_SET: string = "viewerItemInfoSet";
  static readonly OPEN_BOSS_CHANGED: string = "openBossChange";

  constructor(param1: string, ...rest: any[]) {
    super(param1);
    $init(this);
    this._params = rest;
  }

  get params(): any[] {
    return this._params;
  }

}
$class(RoomEvent, "ddt.events.RoomEvent", {
  fields(this: RoomEvent) {
    this._params ??= null;
  },
  describe: "a:params:Array:readonly",
});
