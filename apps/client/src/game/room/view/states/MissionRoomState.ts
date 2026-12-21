// Gerado de `room/view/states/MissionRoomState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseRoomState } from "./BaseRoomState";
import { RoomManager } from "../../RoomManager";
import { MissionRoomView } from "../roomView/MissionRoomView";
import { MainToolBar } from "../../../ddt/view/MainToolBar";
import { StateManager } from "../../../ddt/manager/StateManager";
import { StateType } from "../../../ddt/states/StateType";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { BaseStateView } from "../../../ddt/states/BaseStateView";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class MissionRoomState extends BaseRoomState {
  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    this._roomView = new MissionRoomView(RoomManager.Instance.current);
    this.addChild(this._roomView);
    MainToolBar.Instance.backFunction = $m(this, "leaveAlert");
    super.enter(param1, param2);
  }

  leaveAlert(): void {
    var _loc1_: BaseAlerFrame = null;
    if (RoomManager.Instance.current.selfRoomPlayer.isViewer) {
      StateManager.setState(StateType.DUNGEON_LIST);
    }
    else {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.missionsettle.dungeon.leaveConfirm.contents"), "", LanguageMgr.GetTranslation("cancel"), true, true, false, LayerManager.BLCAK_BLOCKGOUND);
      _loc1_.moveEnable = false;
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    }
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      StateManager.setState(StateType.DUNGEON_LIST);
    }
  }

  getType(): string {
    return StateType.MISSION_ROOM;
  }

  leaving(param1: BaseStateView): void {
    MainToolBar.Instance.backFunction = null;
    super.leaving(param1);
  }

  getBackType(): string {
    return StateType.DUNGEON_LIST;
  }

}
$class(MissionRoomState, "room.view.states.MissionRoomState");
