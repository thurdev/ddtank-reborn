// Gerado de `exitPrompt/ExitPromptFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { ExitAllButton } from "./ExitAllButton";
import { ScrollPanel } from "../com/pickgliss/ui/controls/ScrollPanel";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import type { Scale9CornerImage } from "../com/pickgliss/ui/image/Scale9CornerImage";

export class ExitPromptFrame extends BaseAlerFrame {
  declare _alertInfo: AlertInfo;
  declare _BG: Scale9CornerImage;
  declare _menu: ExitAllButton;
  declare _listScroll: ScrollPanel;
  declare CENTERX: number;
  declare CENTERY: number;

  constructor() {
    super();
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("ddt.exitPrompt.prompt"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true);
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._BG = ComponentFactory.Instance.creatComponentByStylename("ExitPromptFrame.bg");
    this.addToContent(this._BG);
    this._menu = ComponentFactory.Instance.creatComponentByStylename("ExitAllButton");
    this._menu.start();
    if (this._menu.needScorllBar) {
      this._listScroll = ComponentFactory.Instance.creatComponentByStylename("ExitPromptFrame.scrollPanel");
      this._listScroll.hScrollProxy = ScrollPanel.OFF;
      this._listScroll.vScrollProxy = ScrollPanel.ON;
      this._listScroll.setView(this._menu);
      this.addToContent(this._listScroll);
      this._listScroll.invalidateViewport();
    }
    else {
      this._menu.x = this.CENTERX;
      this._menu.y = this.CENTERY;
      this.addToContent(this._menu);
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.NONE_BLOCKGOUND);
  }

  setList(param1: any[]): void {
  }

  _menuChange(param1: Event): void {
    if (this._listScroll) {
      this._listScroll.invalidateViewport();
    }
  }

  removeView(): void {
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    if (this._menu) {
      ObjectUtils.disposeObject(this._menu);
    }
    if (this._listScroll) {
      ObjectUtils.disposeObject(this._listScroll);
    }
    this._BG = null;
    this._menu = null;
    this._listScroll = null;
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._menu.addEventListener(ExitAllButton.CHANGE, $m(this, "_menuChange"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        this.dispatchEvent(new Event("close"));
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.dispose();
        this.dispatchEvent(new Event("submit"));
    }
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(ExitPromptFrame, "exitPrompt.ExitPromptFrame", {
  fields(this: ExitPromptFrame) {
    this._alertInfo ??= null;
    this._BG ??= null;
    this._menu ??= null;
    this._listScroll ??= null;
    this.CENTERX = 13;
    this.CENTERY = 46;
  },
});
