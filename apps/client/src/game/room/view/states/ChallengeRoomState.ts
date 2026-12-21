// Gerado de `room/view/states/ChallengeRoomState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseRoomState } from "./BaseRoomState";
import { RoomManager } from "../../RoomManager";
import { ChallengeRoomView } from "../roomView/ChallengeRoomView";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { StateType } from "../../../ddt/states/StateType";
import type { BaseStateView } from "../../../ddt/states/BaseStateView";

export class ChallengeRoomState extends BaseRoomState {
  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    this._roomView = new ChallengeRoomView(RoomManager.Instance.current);
    this.addChild(this._roomView);
    ChatManager.Instance.state = ChatManager.CHAT_ROOM_STATE;
    if (RoomManager.Instance.haveTempInventPlayer()) {
      GameInSocketOut.sendInviteGame(RoomManager.Instance.tempInventPlayerID);
      RoomManager.Instance.tempInventPlayerID = -1;
    }
    super.enter(param1, param2);
  }

  getType(): string {
    return StateType.CHALLENGE_ROOM;
  }

  getBackType(): string {
    return StateType.ROOM_LIST;
  }

}
$class(ChallengeRoomState, "room.view.states.ChallengeRoomState");
