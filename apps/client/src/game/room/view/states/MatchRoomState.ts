// Gerado de `room/view/states/MatchRoomState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseRoomState } from "./BaseRoomState";
import { RoomManager } from "../../RoomManager";
import { MatchRoomView } from "../roomView/MatchRoomView";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { Step } from "../../../trainer/data/Step";
import { StateType } from "../../../ddt/states/StateType";
import type { BaseStateView } from "../../../ddt/states/BaseStateView";
import type { Event } from "@ddt/flash/events/Event";

export class MatchRoomState extends BaseRoomState {
  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    this._roomView = new MatchRoomView(RoomManager.Instance.current);
    this.addChild(this._roomView);
    super.enter(param1, param2);
  }

  __startLoading(param1: Event): void {
    super.__startLoading(param1);
    SocketManager.Instance.out.syncWeakStep(Step.CREATE_ROOM_TIP);
    SocketManager.Instance.out.syncWeakStep(Step.START_GAME_TIP);
  }

  getType(): string {
    return StateType.MATCH_ROOM;
  }

  getBackType(): string {
    return StateType.ROOM_LIST;
  }

}
$class(MatchRoomState, "room.view.states.MatchRoomState");
