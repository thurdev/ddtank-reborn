// Gerado de `equipretrieve/view/RetrieveHelpFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class RetrieveHelpFrame extends BaseAlerFrame {
  declare _BG: Bitmap;
  declare _alertInfo: AlertInfo;

  constructor() {
    super();
    this.setView();
  }

  setView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("tank.view.equipretrieve.helpTip"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("close"), true, false);
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.info.escEnable = true;
    this._BG = (ComponentFactory.Instance.creatBitmap("equipretrieve.helpInfoBg") as Bitmap);
    this.addToContent(this._BG);
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  dispose(): void {
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    super.dispose();
  }

}
$class(RetrieveHelpFrame, "equipretrieve.view.RetrieveHelpFrame", {
  fields(this: RetrieveHelpFrame) {
    this._BG ??= null;
    this._alertInfo ??= null;
  },
});
