// Gerado de `ddt/view/common/church/ChurchMarryApplySuccess.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class ChurchMarryApplySuccess extends BaseAlerFrame {
  declare _alertInfo: AlertInfo;
  declare _bg: Bitmap;

  constructor() {
    super();
    this.initialize();
  }

  initialize(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("tank.view.common.church.ProposeResponseFrame.titleText");
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("ok");
    this._alertInfo.showCancel = false;
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.MarryApplySuccessAsset");
    this.addToContent(this._bg);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  onFrameResponse(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        SoundManager.instance.play("008");
        this.confirmSubmit();
    }
  }

  confirmSubmit(): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    super.dispose();
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    if (this._bg) {
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this._bg.bitmapData.dispose();
      this._bg.bitmapData = null;
    }
    this._bg = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

}
$class(ChurchMarryApplySuccess, "ddt.view.common.church.ChurchMarryApplySuccess", {
  fields(this: ChurchMarryApplySuccess) {
    this._alertInfo ??= null;
    this._bg ??= null;
  },
});
