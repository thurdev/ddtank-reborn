// Gerado de `roomList/pveRoomList/DungeonListModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { RoomListController } from "../pvpRoomList/RoomListController";
import { RoomInfo } from "../../room/model/RoomInfo";
import { Event } from "@ddt/flash/events/Event";
import type { PlayerInfo } from "../../ddt/data/player/PlayerInfo";

export class DungeonListModel extends EventDispatcher {
  declare _roomList: DictionaryData;
  declare _playerlist: DictionaryData;
  declare _self: PlayerInfo;
  declare _roomTotal: number;
  declare _roomShowMode: number;
  declare _temListArray: any[];
  declare _isAddEnd: boolean;

  static readonly ROOMSHOWMODE_CHANGE: string = "roomshowmodechange";
  static readonly DUNGEON_LIST_UPDATE: string = "DungeonListUpdate";

  constructor() {
    super();
    $init(this);
    this._roomList = new DictionaryData(true);
    this._playerlist = new DictionaryData(true);
    this._self = PlayerManager.Instance.Self;
    this._roomShowMode = 1;
  }

  getSelfPlayerInfo(): PlayerInfo {
    return this._self;
  }

  get isAddEnd(): boolean {
    return this._isAddEnd;
  }

  updateRoom(param1: any[]): void {
    this._roomList.clear();
    this._isAddEnd = false;
    if (param1.length == 0) {
      return;
    }
    param1 = RoomListController.disorder(param1);
    var _loc2_: number = 0;
    while (_loc2_ < param1.length) {
      if (_loc2_ == param1.length - 1) {
        this._isAddEnd = true;
      }
      this._roomList.add(($as(param1[_loc2_], RoomInfo)).ID, $as(param1[_loc2_], RoomInfo));
      _loc2_++;
    }
    this.dispatchEvent(new Event(DungeonListModel.DUNGEON_LIST_UPDATE));
  }

  set roomTotal(param1: number) {
    param1 |= 0;
    this._roomTotal = param1;
  }

  get roomTotal(): number {
    return this._roomTotal;
  }

  getRoomById(param1: number): RoomInfo {
    param1 |= 0;
    return this._roomList.get(param1);
  }

  getRoomList(): DictionaryData {
    return this._roomList;
  }

  addWaitingPlayer(param1: PlayerInfo): void {
    this._playerlist.add(param1.ID, param1);
  }

  removeWaitingPlayer(param1: number): void {
    param1 |= 0;
    this._playerlist.remove(param1);
  }

  getPlayerList(): DictionaryData {
    return this._playerlist;
  }

  get roomShowMode(): number {
    return this._roomShowMode;
  }

  set roomShowMode(param1: number) {
    param1 |= 0;
    this._roomShowMode = param1;
    this.dispatchEvent(new Event(DungeonListModel.ROOMSHOWMODE_CHANGE));
  }

  dispose(): void {
    this._roomList = null;
    this._playerlist = null;
    this._self = null;
  }

}
$class(DungeonListModel, "roomList.pveRoomList.DungeonListModel", {
  fields(this: DungeonListModel) {
    this._roomList ??= null;
    this._playerlist ??= null;
    this._self ??= null;
    this._roomTotal ??= 0;
    this._roomShowMode ??= 0;
    this._temListArray ??= null;
    this._isAddEnd ??= false;
  },
  describe: "a:isAddEnd:Boolean:readonly;a:roomTotal:int:readwrite;a:roomShowMode:int:readwrite",
});
