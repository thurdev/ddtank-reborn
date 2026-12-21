// Gerado de `activeEvents/ActiveController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { ActiveEventsManager } from "./ActiveEventsManager";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import type { ActiveMainFrame } from "./view/ActiveMainFrame";
import type { ActiveSubFrame } from "./view/ActiveSubFrame";
import type { ActiveEventsInfo } from "./data/ActiveEventsInfo";

export class ActiveController extends EventDispatcher {
  declare _activeMainFrame: ActiveMainFrame;
  declare _activeSubFrame: ActiveSubFrame;

  static _instance: ActiveController = null;

  constructor() {
    super();
    $init(this);
  }

  static get instance(): ActiveController {
    if (!ActiveController._instance) {
      ActiveController._instance = new ActiveController();
    }
    return ActiveController._instance;
  }

  get actives(): any[] {
    return ActiveEventsManager.Instance.model.actives;
  }

  set activeMainFrame(param1: ActiveMainFrame) {
    this._activeMainFrame = param1;
  }

  set activeSubFrame(param1: ActiveSubFrame) {
    this._activeSubFrame = param1;
  }

  show(): void {
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__activeComplete"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__activeProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.ACTIVE_EVENTS);
  }

  __onClose(param1: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__activeComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__activeProgress"));
  }

  __activeProgress(param1: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
  }

  __activeComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.ACTIVE_EVENTS) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__activeProgress"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__activeComplete"));
      if (!this._activeMainFrame) {
        this._activeMainFrame = ComponentFactory.Instance.creatComponentByStylename("activeEvents.activeMainFrame");
        this._activeMainFrame.control = this;
        this._activeMainFrame.show();
      }
      else {
        this.closeAllFrame();
      }
    }
  }

  get isShowing(): boolean {
    return this._activeMainFrame != null && this._activeMainFrame.parent != null;
  }

  closeAllFrame(): void {
    if (this._activeMainFrame) {
      this._activeMainFrame.dispose();
      this._activeMainFrame = null;
    }
    if (this._activeSubFrame) {
      this._activeSubFrame.dispose();
      this._activeSubFrame = null;
    }
  }

  closeSubFrame(): void {
    if (this._activeSubFrame) {
      this._activeSubFrame.dispose();
      this._activeSubFrame = null;
    }
  }

  openSubFrame(param1: ActiveEventsInfo): void {
    if (!this._activeSubFrame) {
      this._activeSubFrame = ComponentFactory.Instance.creatComponentByStylename("activeEvents.activeSubFrame");
      this._activeSubFrame.control = this;
    }
    this._activeSubFrame.show();
    this._activeSubFrame.x = this._activeMainFrame.x + this._activeMainFrame.width;
    this._activeSubFrame.y = this._activeMainFrame.y;
    this._activeSubFrame.receiveItem(param1);
  }

}
$class(ActiveController, "activeEvents.ActiveController", {
  fields(this: ActiveController) {
    this._activeMainFrame ??= null;
    this._activeSubFrame ??= null;
  },
  describe: "a:actives:Array:readonly;a:activeMainFrame:activeEvents.view::ActiveMainFrame:writeonly;a:activeSubFrame:activeEvents.view::ActiveSubFrame:writeonly;a:isShowing:Boolean:readonly",
});
