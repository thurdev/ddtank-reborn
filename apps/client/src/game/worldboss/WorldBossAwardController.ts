// Gerado de `worldboss/WorldBossAwardController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { WorldBossAwardView } from "./view/WorldBossAwardView";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { ChatManager } from "../ddt/manager/ChatManager";
import { KeyboardShortcutsManager } from "../ddt/manager/KeyboardShortcutsManager";
import { WorldBossManager } from "./WorldBossManager";
import { WorldBossRoomEvent } from "./event/WorldBossRoomEvent";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { Event } from "@ddt/flash/events/Event";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { InviteManager } from "../ddt/manager/InviteManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";

export class WorldBossAwardController extends BaseStateView {
  declare _optionView: WorldBossAwardView;
  declare _mapLoader: BaseLoader;

  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    LayerManager.Instance.clearnGameDynamic();
    LayerManager.Instance.clearnStageDynamic();
    this.init();
    this.addEvent();
  }

  init(): void {
    this._optionView = new WorldBossAwardView();
    this.addChild(this._optionView);
    ChatManager.Instance.state = ChatManager.CHAT_LITTLEHALL;
    ChatManager.Instance.view.visible = true;
    ChatManager.Instance.chatDisabled = false;
    //ChatManager.Instance.view.moreButtonState = false;
    this.addChild(ChatManager.Instance.view);
    KeyboardShortcutsManager.Instance.forbiddenFull();
  }

  addEvent(): void {
    WorldBossManager.Instance.addEventListener(WorldBossRoomEvent.ALLOW_ENTER, $m(this, "__gotoWorldBossRoom"));
  }

  __gotoWorldBossRoom(param1: WorldBossRoomEvent): void {
    this._mapLoader = LoaderManager.Instance.creatLoader(WorldBossManager.Instance.mapPath, BaseLoader.MODULE_LOADER);
    this._mapLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "onMapSrcLoadedComplete"));
    LoaderManager.Instance.startLoad(this._mapLoader);
  }

  onMapSrcLoadedComplete(param1: Event): void {
    if (StateManager.getState(StateType.WORLDBOSS_ROOM) == null) {
      UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__loadingIsCloseRoom"));
    }
    StateManager.setState(StateType.WORLDBOSS_ROOM);
  }

  __loadingIsCloseRoom(param1: Event): void {
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__loadingIsCloseRoom"));
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.WORLDBOSS_AWARD;
  }

  leaving(param1: BaseStateView): void {
    InviteManager.Instance.enabled = true;
    KeyboardShortcutsManager.Instance.cancelForbidden();
    WorldBossManager.Instance.removeEventListener(WorldBossRoomEvent.ALLOW_ENTER, $m(this, "__gotoWorldBossRoom"));
    this.dispose();
  }

  dispose(): void {
    if (this._optionView) {
      ObjectUtils.disposeObject(this._optionView);
    }
    this._optionView = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(WorldBossAwardController, "worldboss.WorldBossAwardController", {
  fields(this: WorldBossAwardController) {
    this._optionView ??= null;
    this._mapLoader ??= null;
  },
});
