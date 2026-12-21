// Gerado de `littleGame/LittleHall.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { LittleGameOptionView } from "./view/LittleGameOptionView";
import { LittleGameLoader } from "./LittleGameLoader";
import { InviteManager } from "../ddt/manager/InviteManager";
import { ChatManager } from "../ddt/manager/ChatManager";
import { KeyboardShortcutsManager } from "../ddt/manager/KeyboardShortcutsManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../ddt/manager/SocketManager";
import { LittleGameManager } from "./LittleGameManager";
import { StateManager } from "../ddt/manager/StateManager";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import type { Scenario } from "./model/Scenario";
import type { LittleGameSocketEvent } from "./events/LittleGameSocketEvent";
import type { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import type { Event } from "@ddt/flash/events/Event";

export class LittleHall extends BaseStateView {
  declare _game: Scenario;
  declare _optionView: LittleGameOptionView;
  declare _gameLoader: LittleGameLoader;

  constructor() {
    super();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    InviteManager.Instance.enabled = false;
    this._optionView = new LittleGameOptionView();
    this.addChild(this._optionView);
    ChatManager.Instance.state = 26;
    ChatManager.Instance.view.visible = true;
    ChatManager.Instance.chatDisabled = false;
    this.addChild(ChatManager.Instance.view);
    this.addEvent();
    KeyboardShortcutsManager.Instance.forbiddenFull();
    super.enter(param1, param2);
  }

  leaving(param1: BaseStateView): void {
    InviteManager.Instance.enabled = true;
    this.removeEvent();
    KeyboardShortcutsManager.Instance.cancelForbidden();
    if (this._optionView) {
      ObjectUtils.disposeObject(this._optionView);
    }
    this._optionView = null;
    super.leaving(param1);
  }

  addEvent(): void {
    SocketManager.Instance.addEventListener("startload", $m(this, "__loadGame"));
    SocketManager.Instance.addEventListener("gamestart", $m(this, "__gameStart"));
  }

  __gameStart(param1: LittleGameSocketEvent): void {
    LittleGameManager.Instance.enterGame(this._game, param1.pkg);
    StateManager.setState("littleGame", this._game);
    this._game = null;
  }

  __loadGame(param1: LittleGameSocketEvent): void {
    this._game = LittleGameManager.Instance.createGame(param1.pkg);
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.addEventListener("close", $m(this, "__loadClose"));
    UIModuleSmallLoading.Instance.show();
    this._gameLoader = new LittleGameLoader(this._game);
    this._gameLoader.addEventListener("complete", $m(this, "__gameComplete"));
    this._gameLoader.addEventListener("progress", $m(this, "__gameLoaderProgress"));
    this._gameLoader.startup();
  }

  __gameLoaderProgress(param1: LoaderEvent): void {
    UIModuleSmallLoading.Instance.progress = this._gameLoader.progress;
  }

  __loadClose(param1: Event): void {
    UIModuleSmallLoading.Instance.removeEventListener("close", $m(this, "__loadClose"));
    this._gameLoader.shutdown();
  }

  removeEvent(): void {
    SocketManager.Instance.removeEventListener("startload", $m(this, "__loadGame"));
    SocketManager.Instance.removeEventListener("gamestart", $m(this, "__gameStart"));
    UIModuleSmallLoading.Instance.removeEventListener("close", $m(this, "__loadClose"));
  }

  __gameComplete(param1: LoaderEvent): void {
    var _loc2_: LittleGameLoader = $as(param1.currentTarget, LittleGameLoader);
    _loc2_.removeEventListener("complete", $m(this, "__gameComplete"));
    _loc2_.removeEventListener("progress", $m(this, "__gameLoaderProgress"));
    this._game.gameLoader = _loc2_;
    this._game.grid = _loc2_.grid;
    this._game.grid.calculateLinks(0);
    UIModuleSmallLoading.Instance.hide();
    LittleGameManager.Instance.loadComplete();
  }

  getType(): string {
    return "littleHall";
  }

}
$class(LittleHall, "littleGame.LittleHall", {
  fields(this: LittleHall) {
    this._game ??= null;
    this._optionView ??= null;
    this._gameLoader ??= null;
  },
});
