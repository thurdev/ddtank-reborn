// Gerado de `consortion/view/selfConsortia/UpGradeLackRichesFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ConsortionModelControl } from "../../ConsortionModelControl";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class UpGradeLackRichesFrame extends Frame {
  declare _bg: MutipleImage;
  declare _ok: TextButton;
  declare _cancel: TextButton;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("AlertDialog.Info");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeLackRichesFrame.bg");
    this._ok = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeLackRichesFrame.ok");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("consortion.upGradeLackRichesFrame.cancel");
    this.addToContent(this._bg);
    this.addToContent(this._ok);
    this.addToContent(this._cancel);
    this._ok.text = LanguageMgr.GetTranslation("ok");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._ok.addEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._ok.removeEventListener(MouseEvent.CLICK, $m(this, "__okHandler"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __okHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    ConsortionModelControl.Instance.alertTaxFrame();
    this.dispose();
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._bg = null;
    this._ok = null;
    this._cancel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(UpGradeLackRichesFrame, "consortion.view.selfConsortia.UpGradeLackRichesFrame", {
  fields(this: UpGradeLackRichesFrame) {
    this._bg ??= null;
    this._ok ??= null;
    this._cancel ??= null;
  },
});
