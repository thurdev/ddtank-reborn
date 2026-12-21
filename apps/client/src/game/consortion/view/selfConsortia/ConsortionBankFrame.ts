// Gerado de `consortion/view/selfConsortia/ConsortionBankFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import type { Scale9CornerImage } from "../../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ConsortionBankBagView } from "./ConsortionBankBagView";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class ConsortionBankFrame extends Frame {
  declare _bg: Scale9CornerImage;
  declare _titleBmp: Bitmap;
  declare _bankbagView: ConsortionBankBagView;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.consortiabank.ConsortiaBankView.titleText");
    this._bg = ComponentFactory.Instance.creatComponentByStylename("consortion.bank.bg");
    this._titleBmp = ComponentFactory.Instance.creatBitmap("asset.consortion.bankFrame.title");
    this._bankbagView = ComponentFactory.Instance.creatCustomObject("consortionBankBagView");
    this.addToContent(this._bg);
    this.addToContent(this._titleBmp);
    this.addToContent(this._bankbagView);
    this._bankbagView.isNeedCard(false);
    this._bankbagView.info = PlayerManager.Instance.Self;
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  __clickHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    this.removeEvent();
    if (this._bankbagView) {
      this._bankbagView.dispose();
    }
    this._bankbagView = null;
    super.dispose();
    this._bg = null;
    this._titleBmp = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ConsortionBankFrame, "consortion.view.selfConsortia.ConsortionBankFrame", {
  fields(this: ConsortionBankFrame) {
    this._bg ??= null;
    this._titleBmp ??= null;
    this._bankbagView ??= null;
  },
});
