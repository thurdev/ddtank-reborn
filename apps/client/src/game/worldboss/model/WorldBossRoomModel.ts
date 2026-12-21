// Gerado de `worldboss/model/WorldBossRoomModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { PlayerVO } from "../player/PlayerVO";
import { setTimeout } from "@ddt/flash/utils/functions";
import { WorldBossRoomEvent } from "../event/WorldBossRoomEvent";
import type { Point } from "@ddt/flash/geom/Point";

export class WorldBossRoomModel extends EventDispatcher {
  declare _players: DictionaryData;
  declare _playersBuffer: any[];
  declare _playerNameVisible: boolean;
  declare _playerChatBallVisible: boolean;
  declare _playerFireVisible: boolean;

  constructor() {
    super();
    $init(this);
    this._players = new DictionaryData(true);
    this._playersBuffer = new Array();
  }

  get players(): DictionaryData {
    return this._players;
  }

  addPlayer(param1: PlayerVO): void {
    this._playersBuffer.push(param1);
    setTimeout($m(this, "addPlayerToMap"), 500 + this._playersBuffer.length * 200);
  }

  addPlayerToMap(): void {
    if (!this._players || !this._playersBuffer[0]) {
      return;
    }
    this._players.add(this._playersBuffer[0].playerInfo.ID, this._playersBuffer[0]);
    this._playersBuffer.shift();
  }

  updatePlayerStauts(param1: number, param2: number, param3: Point): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: number = 0;
    var _loc5_: PlayerVO = null;
    if (this._playersBuffer && this._playersBuffer.length > 0) {
      _loc4_ = 0;
      while (_loc4_ < this._playersBuffer.length) {
        if (param1 == this._playersBuffer[_loc4_].playerInfo.ID) {
          _loc5_ = $as(this._playersBuffer[_loc4_], PlayerVO);
          _loc5_.playerStauts = param2;
          _loc5_.playerPos = param3;
          return;
        }
        _loc4_++;
      }
    }
  }

  removePlayer(param1: number): void {
    param1 |= 0;
    this._players.remove(param1);
  }

  getPlayers(): DictionaryData {
    return this._players;
  }

  getPlayerFromID(param1: number): PlayerVO {
    param1 |= 0;
    return this._players.get(param1);
  }

  reset(): void {
    this.dispose();
    this._players = new DictionaryData(true);
  }

  get playerNameVisible(): boolean {
    return this._playerNameVisible;
  }

  set playerNameVisible(param1: boolean) {
    this._playerNameVisible = param1;
    this.dispatchEvent(new WorldBossRoomEvent(WorldBossRoomEvent.PLAYER_NAME_VISIBLE));
  }

  dispose(): void {
    this._players = null;
    this._playersBuffer = null;
  }

}
$class(WorldBossRoomModel, "worldboss.model.WorldBossRoomModel", {
  fields(this: WorldBossRoomModel) {
    this._players ??= null;
    this._playersBuffer ??= null;
    this._playerNameVisible = true;
    this._playerChatBallVisible = true;
    this._playerFireVisible = true;
  },
  describe: "a:players:road7th.data::DictionaryData:readonly;a:playerNameVisible:Boolean:readwrite",
});
