// Gerado de `ddt/manager/StageFocusManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { ShowTipManager } from "../../com/pickgliss/ui/ShowTipManager";
import type { Stage } from "@ddt/flash/display/Stage";
import type { InteractiveObject } from "@ddt/flash/display/InteractiveObject";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class StageFocusManager {
  declare _count: number;
  declare _stage: Stage;
  declare _view: Sprite;
  declare _currentActiveObject: InteractiveObject;

  static instance: StageFocusManager = null;

  constructor() {
    $init(this);
  }

  static getInstance(): StageFocusManager {
    if (StageFocusManager.instance == null) {
      StageFocusManager.instance = new StageFocusManager();
    }
    return StageFocusManager.instance;
  }

  setup(param1: Stage): void {
    this._stage = param1;
    this._view = new Sprite();
    this._view.graphics.beginFill(0, 0.75);
    this._view.graphics.drawRect(0, 0, StageReferance.stageWidth, StageReferance.stageHeight);
    this._view.graphics.endFill();
    this._view.buttonMode = true;
    this._view.addChild(ComponentFactory.Instance.creatCustomObject("tip.StageFocus"));
    this.addEvent();
  }

  removeEvent(): void {
    this._stage.removeEventListener(Event.DEACTIVATE, $m(this, "__deactivateHandler"));
    this._stage.removeEventListener(Event.ACTIVATE, $m(this, "__activateHandler"));
  }

  addEvent(): void {
    this._stage.addEventListener(Event.DEACTIVATE, $m(this, "__deactivateHandler"));
    this._stage.addEventListener(Event.ACTIVATE, $m(this, "__activateHandler"));
  }

  __deactivateHandler(param1: Event): void {
    this._stage.addChild(this._view);
    this.fadein();
    ShowTipManager.Instance.removeAllTip();
  }

  __activateHandler(param1: Event): void {
    this.stopFade();
    if (this._view.stage && this._currentActiveObject) {
      this._view.stage.focus = this._currentActiveObject;
    }
    if (this._view.parent) {
      this._view.parent.removeChild(this._view);
    }
  }

  __enterFrameHandler(param1: Event): void {
    ++this._count;
    if (this._count >= 2) {
      this._view.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrameHandler"));
      if (this._view.parent) {
        this._view.parent.removeChild(this._view);
      }
      this._count = 0;
    }
  }

  __onClickHandler(param1: MouseEvent): void {
    param1.stopImmediatePropagation();
    param1.stopPropagation();
  }

  setActiveFocus(param1: InteractiveObject): void {
    this._currentActiveObject = param1;
  }

  fadein(): void {
    this._view.alpha = 0;
    this._view.addEventListener(Event.ENTER_FRAME, $m(this, "__onFadein"));
  }

  stopFade(): void {
    this._view.alpha = 1;
    this._view.removeEventListener(Event.ENTER_FRAME, $m(this, "__onFadein"));
  }

  __onFadein(param1: Event): void {
    if (this._view.alpha < 0.95) {
      this._view.alpha += 0.05;
    }
    else {
      this._view.alpha = 1;
      this._view.removeEventListener(Event.ENTER_FRAME, $m(this, "__onFadein"));
    }
  }

}
$class(StageFocusManager, "ddt.manager.StageFocusManager", {
  fields(this: StageFocusManager) {
    this._count ??= 0;
    this._stage ??= null;
    this._view ??= null;
    this._currentActiveObject ??= null;
  },
});
