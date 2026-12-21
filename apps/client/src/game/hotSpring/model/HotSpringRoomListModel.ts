// Gerado de `hotSpring/model/HotSpringRoomListModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DictionaryData } from "../../road7th/data/DictionaryData";
import { HotSpringManager } from "../../ddt/manager/HotSpringManager";
import { HotSpringRoomListEvent } from "../event/HotSpringRoomListEvent";
import type { HotSpringRoomInfo } from "../../ddt/data/HotSpringRoomInfo";

export class HotSpringRoomListModel extends EventDispatcher {
  declare _roomList: DictionaryData;
  declare _roomSelf: HotSpringRoomInfo;

  static _instance: HotSpringRoomListModel = null;

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): HotSpringRoomListModel {
    if (HotSpringRoomListModel._instance == null) {
      HotSpringRoomListModel._instance = new HotSpringRoomListModel();
    }
    return HotSpringRoomListModel._instance;
  }

  get roomList(): DictionaryData {
    this._roomList.list.sortOn("roomNumber", Array.NUMERIC);
    return this._roomList;
  }

  roomAddOrUpdate(param1: HotSpringRoomInfo): void {
    if (HotSpringManager.instance.roomCurrently && HotSpringManager.instance.roomCurrently.roomID == param1.roomID) {
      HotSpringManager.instance.roomCurrently = param1;
    }
    if (this._roomList.get(param1.roomID) != null) {
      this._roomList.add(param1.roomID, param1);
      this.dispatchEvent(new HotSpringRoomListEvent(HotSpringRoomListEvent.ROOM_UPDATE, param1));
    }
    else {
      this._roomList.add(param1.roomID, param1);
      this.dispatchEvent(new HotSpringRoomListEvent(HotSpringRoomListEvent.ROOM_ADD, param1));
      this.dispatchEvent(new HotSpringRoomListEvent(HotSpringRoomListEvent.ROOM_LIST_UPDATE));
    }
  }

  roomRemove(param1: number): void {
    param1 |= 0;
    this._roomList.remove(param1);
    this.dispatchEvent(new HotSpringRoomListEvent(HotSpringRoomListEvent.ROOM_REMOVE, param1));
    this.dispatchEvent(new HotSpringRoomListEvent(HotSpringRoomListEvent.ROOM_LIST_UPDATE));
  }

  get roomSelf(): HotSpringRoomInfo {
    return this._roomSelf;
  }

  set roomSelf(param1: HotSpringRoomInfo) {
    this._roomSelf = param1;
    this.dispatchEvent(new HotSpringRoomListEvent(HotSpringRoomListEvent.ROOM_CREATE, this._roomSelf));
  }

  dispose(): void {
    this._roomSelf = null;
    if (this._roomList) {
      this._roomList.clear();
    }
    this._roomList = null;
    HotSpringRoomListModel._instance = null;
  }

}
$class(HotSpringRoomListModel, "hotSpring.model.HotSpringRoomListModel", {
  fields(this: HotSpringRoomListModel) {
    this._roomList ??= null;
    this._roomSelf ??= null;
    this._roomList = new DictionaryData();
  },
  describe: "a:roomList:road7th.data::DictionaryData:readonly;a:roomSelf:ddt.data::HotSpringRoomInfo:readwrite",
});
