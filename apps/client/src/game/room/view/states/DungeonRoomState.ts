// Gerado de `room/view/states/DungeonRoomState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseRoomState } from "./BaseRoomState";
import { RoomManager } from "../../RoomManager";
import { DungeonRoomView } from "../roomView/DungeonRoomView";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { RoomInfo } from "../../model/RoomInfo";
import { StateType } from "../../../ddt/states/StateType";
import type { BaseStateView } from "../../../ddt/states/BaseStateView";

export class DungeonRoomState extends BaseRoomState {
  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    this._roomView = new DungeonRoomView(RoomManager.Instance.current);
    this.addChild(this._roomView);
    super.enter(param1, param2);
  }

  leaving(param1: BaseStateView): void {
    if (this._info && this._info.selfRoomPlayer.isHost) {
      if (RoomManager.Instance.current.isOpenBoss) {
        GameInSocketOut.sendGameRoomSetUp(10000, RoomInfo.DUNGEON_ROOM, true, this._info.roomPass, this._info.roomName, 1, this._info.hardLevel, 0, false, this._info.mapId);
      }
      else {
        GameInSocketOut.sendGameRoomSetUp(10000, RoomInfo.DUNGEON_ROOM, false, this._info.roomPass, this._info.roomName, 1, 0, 0, false, 0);
      }
    }
    super.leaving(param1);
  }

  getType(): string {
    return StateType.DUNGEON_ROOM;
  }

  getBackType(): string {
    return StateType.DUNGEON_LIST;
  }

}
$class(DungeonRoomState, "room.view.states.DungeonRoomState");
