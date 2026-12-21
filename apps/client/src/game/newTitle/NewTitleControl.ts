// Gerado de `newTitle/NewTitleControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { NewTitleManager } from "./NewTitleManager";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import type { NewTitleFrame } from "./view/NewTitleFrame";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";
import type { NewTitleEvent } from "./event/NewTitleEvent";
import type { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import type { Event } from "@ddt/flash/events/Event";

export class NewTitleControl extends EventDispatcher {
  declare _titleFrame: NewTitleFrame;

  static loadComplete: boolean = false;
  static useFirst: boolean = true;
  static _instance: NewTitleControl = null;

  constructor(target: IEventDispatcher = null) {
    super(target);
    $init(this);
  }

  static get instance(): NewTitleControl {
    if (!NewTitleControl._instance) {
      NewTitleControl._instance = new NewTitleControl();
    }
    return NewTitleControl._instance;
  }

  setup(): void {
    NewTitleManager.instance.addEventListener("newTitleOpenView", $m(this, "__onOpenView"));
  }

  __onOpenView(event: NewTitleEvent): void {
    this.show();
  }

  show(): void {
    if (NewTitleControl.loadComplete) {
      this.showTitleFrame();
    }
    else if (NewTitleControl.useFirst) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener("close", $m(this, "__onClose"));
      UIModuleLoader.Instance.addEventListener("uiMoudleProgress", $m(this, "__progressShow"));
      UIModuleLoader.Instance.addEventListener("uiModuleComplete", $m(this, "__complainShow"));
      UIModuleLoader.Instance.addUIModuleImp("newTitle");
    }
  }

  __complainShow(event: UIModuleEvent): void {
    if (event.module == "newTitle") {
      UIModuleSmallLoading.Instance.removeEventListener("close", $m(this, "__onClose"));
      UIModuleLoader.Instance.removeEventListener("uiMoudleProgress", $m(this, "__progressShow"));
      UIModuleLoader.Instance.removeEventListener("uiModuleComplete", $m(this, "__complainShow"));
      UIModuleSmallLoading.Instance.hide();
      NewTitleControl.loadComplete = true;
      NewTitleControl.useFirst = false;
      this.show();
    }
  }

  __progressShow(event: UIModuleEvent): void {
    if (event.module == "newTitle") {
      UIModuleSmallLoading.Instance.progress = int(event.loader.progress * 100);
    }
  }

  __onClose(event: Event): void {
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener("close", $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener("uiMoudleProgress", $m(this, "__progressShow"));
    UIModuleLoader.Instance.removeEventListener("uiModuleComplete", $m(this, "__complainShow"));
  }

  showTitleFrame(): void {
    this._titleFrame = ComponentFactory.Instance.creatComponentByStylename("newTitle.newTitleView");
    this._titleFrame.show();
  }

  hide(): void {
    if (this._titleFrame) {
      this._titleFrame.dispose();
      this._titleFrame = null;
    }
  }

}
$class(NewTitleControl, "newTitle.NewTitleControl", {
  fields(this: NewTitleControl) {
    this._titleFrame ??= null;
  },
});
