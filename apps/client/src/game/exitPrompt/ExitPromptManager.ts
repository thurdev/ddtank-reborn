// Gerado de `exitPrompt/ExitPromptManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { DesktopManager } from "../ddt/manager/DesktopManager";
import { PathManager } from "../ddt/manager/PathManager";
import { TaskManager } from "../ddt/manager/TaskManager";
import type { ExitPromptFrame } from "./ExitPromptFrame";
import type { Event } from "@ddt/flash/events/Event";

export class ExitPromptManager {
  declare _exitPromptView: ExitPromptFrame;
  declare _fun: Function;
  declare _isExitToLogin: string;

  static _instance: ExitPromptManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): ExitPromptManager {
    if (ExitPromptManager._instance == null) {
      ExitPromptManager._instance = new ExitPromptManager();
    }
    return ExitPromptManager._instance;
  }

  init(): void {
    if (ExternalInterface.available) {
      ExternalInterface.addCallback("swfExitPrompt", $m(this, "receivedFromJavaScript"));
    }
  }

  showView(param1: string = "0"): void {
    this._isExitToLogin = param1;
    this._exitPromptView = ComponentFactory.Instance.creatComponentByStylename("ExitPromptFrame");
    this._exitPromptView.show();
    this._exitPromptView.addEventListener("submit", $m(this, "_submitExit"));
    this._exitPromptView.addEventListener("close", $m(this, "_closeExit"));
  }

  _submitExit(param1: Event): void {
    if (this._exitPromptView) {
      this._exitPromptView.dispose();
    }
    this._exitPromptView = null;
    if (DesktopManager.Instance.isDesktop) {
      ExternalInterface.call("ExitGameToLogin", this._isExitToLogin, PathManager.solveLogin());
    }
    else if (ExternalInterface.available) {
      ExternalInterface.call("closeWindow", this._isExitToLogin, PathManager.solveLogin());
    }
  }

  _closeExit(param1: Event): void {
    if (this._exitPromptView) {
      this._exitPromptView.dispose();
    }
    this._exitPromptView = null;
  }

  receivedFromJavaScript(param1: string = ""): void {
    if (!this._exitPromptView) {
      this.showView();
    }
  }

  changeJSQuestVar(): void {
    if (ExternalInterface.available) {
      ExternalInterface.call("setDailyTask", String(TaskManager.getAvailableQuests(2).list.length));
      ExternalInterface.call("setDailyActivity", String(TaskManager.getAvailableQuests(3).list.length));
    }
  }

}
$class(ExitPromptManager, "exitPrompt.ExitPromptManager", {
  fields(this: ExitPromptManager) {
    this._exitPromptView ??= null;
    this._fun ??= null;
    this._isExitToLogin ??= null;
  },
});
