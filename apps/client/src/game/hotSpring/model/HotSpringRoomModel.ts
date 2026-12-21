// Gerado de `hotSpring/model/HotSpringRoomModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { MapVO } from "../vo/MapVO";
import { PlayerVO } from "../vo/PlayerVO";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { HotSpringRoomListEvent } from "../event/HotSpringRoomListEvent";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { HotSpringRoomEvent } from "../event/HotSpringRoomEvent";
import { ServerConfigManager } from "../../ddt/manager/ServerConfigManager";
import type { HotSpringRoomInfo } from "../../ddt/data/HotSpringRoomInfo";

export class HotSpringRoomModel extends EventDispatcher {
  declare _roomSelf: HotSpringRoomInfo;
  declare _mapVO: MapVO;
  declare _selfVO: PlayerVO;
  declare _roomPlayerList: DictionaryData;

  static _instance: HotSpringRoomModel = null;
  static readonly expUpArray: any[] = [0, 200, 240, 288, 346, 415, 498, 597, 717, 860, 946, 1041, 1145, 1259, 1385, 1523, 1676, 1843, 2028, 2231, 2342, 2459, 2582, 2711, 2847, 2989, 3139, 3295, 3460, 3633, 3815, 3929, 4047, 4169, 4294, 4423, 4555, 4692, 4833, 4978, 5127, 5281, 5439, 5602, 5770, 5944, 6122, 6306, 6495, 6690, 6890, 7097, 7310, 7529, 7755, 7988, 8227, 8474, 8728, 8990, 9260];

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): HotSpringRoomModel {
    if (HotSpringRoomModel._instance == null) {
      HotSpringRoomModel._instance = new HotSpringRoomModel();
    }
    return HotSpringRoomModel._instance;
  }

  get roomSelf(): HotSpringRoomInfo {
    return this._roomSelf;
  }

  set roomSelf(param1: HotSpringRoomInfo) {
    this._roomSelf = param1;
    this.dispatchEvent(new HotSpringRoomListEvent(HotSpringRoomListEvent.ROOM_CREATE, this._roomSelf));
  }

  get roomPlayerList(): DictionaryData {
    return this._roomPlayerList;
  }

  set roomPlayerList(param1: DictionaryData) {
    this._roomPlayerList = param1;
  }

  roomPlayerAddOrUpdate(param1: PlayerVO): void {
    if (param1.playerInfo.ID == PlayerManager.Instance.Self.ID) {
      this._selfVO = param1;
    }
    if (this._roomPlayerList.get(param1.playerInfo.ID)) {
      this._roomPlayerList.add(param1.playerInfo.ID, param1);
      this.dispatchEvent(new HotSpringRoomEvent(HotSpringRoomEvent.ROOM_PLAYER_UPDATE, param1));
    }
    else {
      this._roomPlayerList.add(param1.playerInfo.ID, param1);
      this.dispatchEvent(new HotSpringRoomEvent(HotSpringRoomEvent.ROOM_PLAYER_ADD, param1));
    }
  }

  roomPlayerRemove(param1: number): void {
    param1 |= 0;
    if (this._roomPlayerList) {
      this._roomPlayerList.remove(param1);
    }
    this.dispatchEvent(new HotSpringRoomEvent(HotSpringRoomEvent.ROOM_PLAYER_REMOVE, param1));
  }

  set mapVO(param1: MapVO) {
    this._mapVO = param1;
  }

  get mapVO(): MapVO {
    return this._mapVO;
  }

  get selfVO(): PlayerVO {
    return this._selfVO;
  }

  set selfVO(param1: PlayerVO) {
    this._selfVO = param1;
  }

  getExpUpValue(param1: number, param2: number, param3: number = 0): number {
    param1 |= 0; param2 |= 0; param3 |= 0;
    var _loc4_: number = 0;
    switch (param1) {
      case 1:
        _loc4_ = int(ServerConfigManager.instance.HotSpringExp[param2]);
    }
    return int(Math.round(_loc4_ / 60 * (1 + param3 * 0.1)));
  }

  dispose(): void {
    this._roomSelf = null;
    this._mapVO = null;
    this._selfVO = null;
    if (this._roomPlayerList) {
      while (this._roomPlayerList.list.length > 0) {
        this._roomPlayerList.list.shift();
      }
      this._roomPlayerList.clear();
    }
    this._roomPlayerList = null;
    HotSpringRoomModel._instance = null;
  }

}
$class(HotSpringRoomModel, "hotSpring.model.HotSpringRoomModel", {
  fields(this: HotSpringRoomModel) {
    this._roomSelf ??= null;
    this._mapVO ??= null;
    this._selfVO ??= null;
    this._roomPlayerList ??= null;
    this._mapVO = new MapVO();
    this._selfVO = new PlayerVO();
    this._roomPlayerList = new DictionaryData();
  },
  describe: "a:roomSelf:ddt.data::HotSpringRoomInfo:readwrite;a:roomPlayerList:road7th.data::DictionaryData:readwrite;a:mapVO:hotSpring.vo::MapVO:readwrite;a:selfVO:hotSpring.vo::PlayerVO:readwrite",
});
