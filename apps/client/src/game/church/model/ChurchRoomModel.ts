// Gerado de `church/model/ChurchRoomModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { WeddingRoomEvent } from "../events/WeddingRoomEvent";
import type { PlayerVO } from "../vo/PlayerVO";

export class ChurchRoomModel extends EventDispatcher {
  declare _players: DictionaryData;
  declare _playerNameVisible: boolean;
  declare _playerChatBallVisible: boolean;
  declare _playerFireVisible: boolean;
  declare _fireEnable: boolean;
  declare _fireTemplateIDList: any[];

  constructor() {
    super();
    $init(this);
    this._players = new DictionaryData(true);
  }

  get players(): DictionaryData {
    return this._players;
  }

  addPlayer(param1: PlayerVO): void {
    this._players.add(param1.playerInfo.ID, param1);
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
    this.dispatchEvent(new WeddingRoomEvent(WeddingRoomEvent.PLAYER_NAME_VISIBLE));
  }

  get playerChatBallVisible(): boolean {
    return this._playerChatBallVisible;
  }

  set playerChatBallVisible(param1: boolean) {
    this._playerChatBallVisible = param1;
    this.dispatchEvent(new WeddingRoomEvent(WeddingRoomEvent.PLAYER_CHATBALL_VISIBLE));
  }

  set playerFireVisible(param1: boolean) {
    this._playerFireVisible = param1;
  }

  get playerFireVisible(): boolean {
    return this._playerFireVisible;
  }

  set fireEnable(param1: boolean) {
    this._fireEnable = param1;
    this.dispatchEvent(new WeddingRoomEvent(WeddingRoomEvent.ROOM_FIRE_ENABLE_CHANGE));
  }

  get fireEnable(): boolean {
    return this._fireEnable;
  }

  get fireTemplateIDList(): any[] {
    return this._fireTemplateIDList;
  }

  dispose(): void {
    this._players = null;
  }

}
$class(ChurchRoomModel, "church.model.ChurchRoomModel", {
  fields(this: ChurchRoomModel) {
    this._players ??= null;
    this._playerNameVisible = true;
    this._playerChatBallVisible = true;
    this._playerFireVisible = true;
    this._fireEnable ??= false;
    this._fireTemplateIDList ??= null;
    this._fireTemplateIDList = [21002, 21006];
  },
  describe: "a:players:road7th.data::DictionaryData:readonly;a:playerNameVisible:Boolean:readwrite;a:playerChatBallVisible:Boolean:readwrite;a:playerFireVisible:Boolean:readwrite;a:fireEnable:Boolean:readwrite;a:fireTemplateIDList:Array:readonly",
});
