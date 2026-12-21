// Gerado de `room/view/states/BaseRoomState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../../../ddt/states/BaseStateView";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { RoomManager } from "../../RoomManager";
import { MainToolBar } from "../../../ddt/view/MainToolBar";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { EffortMovieClipManager } from "../../../ddt/manager/EffortMovieClipManager";
import { CacheSysManager } from "../../../com/pickgliss/manager/CacheSysManager";
import { CacheConsts } from "../../../ddt/constants/CacheConsts";
import { ChatManager } from "../../../ddt/manager/ChatManager";
import { AcademyManager } from "../../../ddt/manager/AcademyManager";
import { GameManager } from "../../../game/GameManager";
import { StateManager } from "../../../ddt/manager/StateManager";
import { GameInSocketOut } from "../../../ddt/manager/GameInSocketOut";
import { BaseLoader } from "../../../com/pickgliss/loader/BaseLoader";
import { ShapeManager } from "../../../par/ShapeManager";
import { LoaderManager } from "../../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../../../ddt/manager/PathManager";
import { LoaderEvent } from "../../../com/pickgliss/loader/LoaderEvent";
import { ParticleManager } from "../../../par/ParticleManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { StateType } from "../../../ddt/states/StateType";
import type { RoomInfo } from "../../model/RoomInfo";
import type { BaseRoomView } from "../roomView/BaseRoomView";
import type { Event } from "@ddt/flash/events/Event";
import type { CrazyTankSocketEvent } from "../../../ddt/events/CrazyTankSocketEvent";

export class BaseRoomState extends BaseStateView {
  declare _info: RoomInfo;
  declare _roomView: BaseRoomView;

  constructor() {
    super();
    this.initParicleEnginee();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    SoundManager.instance.playMusic("065");
    this._info = RoomManager.Instance.current;
    MainToolBar.Instance.show();
    if (this._info.selfRoomPlayer.isViewer) {
      MainToolBar.Instance.setRoomStartState();
      MainToolBar.Instance.setReturnEnable(true);
    }
    if (PlayerManager.Instance.hasTempStyle) {
      PlayerManager.Instance.readAllTempStyleEvent();
    }
    this.initEvents();
    EffortMovieClipManager.Instance.show();
    CacheSysManager.unlock(CacheConsts.ALERT_IN_FIGHT);
    CacheSysManager.getInstance().release(CacheConsts.ALERT_IN_FIGHT, 1200);
    this.addChild(ChatManager.Instance.view);
    ChatManager.Instance.state = ChatManager.CHAT_ROOM_STATE;
    ChatManager.Instance.setFocus();
    AcademyManager.Instance.showAlert();
    PlayerManager.Instance.Self.sendOverTimeListByBody();
  }

  initEvents(): void {
    GameManager.Instance.addEventListener(GameManager.START_LOAD, $m(this, "__startLoading"));
    StateManager.getInGame_Step_1 = true;
  }

  removeEvents(): void {
    GameManager.Instance.removeEventListener(GameManager.START_LOAD, $m(this, "__startLoading"));
    StateManager.getInGame_Step_8 = true;
  }

  leaving(param1: BaseStateView): void {
    this.removeEvents();
    if (this._roomView) {
      this._roomView.dispose();
      this._roomView = null;
    }
    this._info = null;
    if (StateManager.isExitRoom(param1.getType())) {
      GameInSocketOut.sendGamePlayerExit();
      GameManager.Instance.reset();
      RoomManager.Instance.reset();
    }
    MainToolBar.Instance.enableAll();
    super.leaving(param1);
    PlayerManager.Instance.Self.sendOverTimeListByBody();
  }

  initParicleEnginee(): void {
    var _loc1_: BaseLoader = null;
    if (!ShapeManager.ready) {
      _loc1_ = LoaderManager.Instance.creatLoader(PathManager.FLASHSITE + "shape.swf", BaseLoader.MODULE_LOADER);
      _loc1_.addEventListener(LoaderEvent.COMPLETE, $m(this, "__modelCompleted"));
      LoaderManager.Instance.startLoad(_loc1_);
    }
    ParticleManager.initPartical(PathManager.FLASHSITE);
  }

  __startLoading(param1: Event): void {
    StateManager.getInGame_Step_6 = true;
    ChatManager.Instance.input.faceEnabled = false;
    LayerManager.Instance.clearnGameDynamic();
    StateManager.setState(StateType.ROOM_LOADING, GameManager.Instance.Current);
    StateManager.getInGame_Step_7 = true;
  }

  __onFightNpc(param1: CrazyTankSocketEvent): void {
  }

  __modelCompleted(param1: Event): void {
    ($as(param1.currentTarget, BaseLoader)).removeEventListener(LoaderEvent.COMPLETE, $m(this, "__modelCompleted"));
    ShapeManager.setup();
  }

}
$class(BaseRoomState, "room.view.states.BaseRoomState", {
  fields(this: BaseRoomState) {
    this._info ??= null;
    this._roomView ??= null;
  },
});
