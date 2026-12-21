// Gerado de `roomLoading/RoomLoadingState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { GameInfo } from "../game/model/GameInfo";
import { RoomLoadingView } from "./view/RoomLoadingView";
import { ChatManager } from "../ddt/manager/ChatManager";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { RoomManager } from "../room/RoomManager";
import { GameInSocketOut } from "../ddt/manager/GameInSocketOut";
import { EffortMovieClipManager } from "../ddt/manager/EffortMovieClipManager";
import { StateManager } from "../ddt/manager/StateManager";
import { GameManager } from "../game/GameManager";
import { StateType } from "../ddt/states/StateType";

export class RoomLoadingState extends BaseStateView {
  declare _current: GameInfo;
  declare _loadingView: RoomLoadingView;

  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    this._current = $as(param2, GameInfo);
    this._loadingView = new RoomLoadingView(this._current);
    this.addChild(this._loadingView);
    ChatManager.Instance.state = ChatManager.CHAT_GAME_LOADING;
    ChatManager.Instance.view.visible = true;
    this.addChild(ChatManager.Instance.view);
    MainToolBar.Instance.hide();
    RoomManager.Instance.current.resetStates();
    if (RoomManager.Instance.current.selfRoomPlayer.isHost) {
      GameInSocketOut.sendPlayerState(2);
    }
    else {
      GameInSocketOut.sendPlayerState(0);
    }
    EffortMovieClipManager.Instance.stop();
    ChatManager.Instance.setFocus();
  }

  leaving(param1: BaseStateView): void {
    if (this._loadingView) {
      this._loadingView.dispose();
      this._loadingView = null;
    }
    this._current = null;
    if (StateManager.isExitRoom(param1.getType())) {
      GameInSocketOut.sendGamePlayerExit();
      GameManager.Instance.reset();
      RoomManager.Instance.reset();
    }
    MainToolBar.Instance.enableAll();
    super.leaving(param1);
  }

  getType(): string {
    return StateType.ROOM_LOADING;
  }

}
$class(RoomLoadingState, "roomLoading.RoomLoadingState", {
  fields(this: RoomLoadingState) {
    this._current ??= null;
    this._loadingView ??= null;
  },
});
