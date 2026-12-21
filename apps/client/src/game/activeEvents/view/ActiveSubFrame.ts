// Gerado de `activeEvents/view/ActiveSubFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { ActiveSubContent } from "./ActiveSubContent";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import type { ActiveController } from "../ActiveController";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ActiveEventsInfo } from "../data/ActiveEventsInfo";

export class ActiveSubFrame extends Frame {
  declare _closeBtn: TextButton;
  declare _panel: ScrollPanel;
  declare _control: ActiveController;
  declare _content: ActiveSubContent;
  declare _bg: Bitmap;

  constructor() {
    super();
    this._init();
    this.addEvent();
  }

  set control(param1: ActiveController) {
    this._control = param1;
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    ObjectUtils.disposeObject(this._closeBtn);
    this._closeBtn = null;
    ObjectUtils.disposeObject(this._panel);
    this._panel = null;
    ObjectUtils.disposeObject(this._content);
    this._content = null;
    this._control.activeSubFrame = null;
    this._control = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER);
  }

  receiveItem(param1: ActiveEventsInfo): void {
    this._content.info = param1;
  }

  _init(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.activeEvents.mainBg");
    this._bg.width = 355;
    this.addToContent(this._bg);
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("activeEvents.activeCloseBtnII");
    this._closeBtn.text = LanguageMgr.GetTranslation("cancel");
    this.addToContent(this._closeBtn);
    this._content = new ActiveSubContent();
    this.addToContent(this._content);
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_frameEventHd"));
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "_closeBtnHd"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_frameEventHd"));
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "_closeBtnHd"));
  }

  _frameEventHd(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
        this.dispose();
    }
  }

  _closeBtnHd(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._control.closeSubFrame();
  }

}
$class(ActiveSubFrame, "activeEvents.view.ActiveSubFrame", {
  fields(this: ActiveSubFrame) {
    this._closeBtn ??= null;
    this._panel ??= null;
    this._control ??= null;
    this._content ??= null;
    this._bg ??= null;
  },
  describe: "a:control:activeEvents::ActiveController:writeonly",
});
