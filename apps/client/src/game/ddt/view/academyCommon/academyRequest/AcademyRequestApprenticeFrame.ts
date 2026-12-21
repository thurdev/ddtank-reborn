// Gerado de `ddt/view/academyCommon/academyRequest/AcademyRequestApprenticeFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { AcademyRequestMasterFrame } from "./AcademyRequestMasterFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { PlayerState } from "../../../data/player/PlayerState";
import { MessageTipManager } from "../../../manager/MessageTipManager";
import { FilterWordManager } from "../../../utils/FilterWordManager";
import { SocketManager } from "../../../manager/SocketManager";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";

export class AcademyRequestApprenticeFrame extends AcademyRequestMasterFrame {
  constructor() {
    super();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  initContent(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestApprenticeFrame.title");
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestApprenticeFrame.submitLabel");
    this._alertInfo.showCancel = false;
    this.info = this._alertInfo;
    this._inputBG = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.inputBg");
    this.addToContent(this._inputBG);
    this._inputText = ComponentFactory.Instance.creat("academyCommon.academyRequest.inputxt");
    this._inputText.maxChars = AcademyRequestMasterFrame.MAX_CHAES;
    this._inputText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestApprenticeFrame.account");
    this.addToContent(this._inputText);
    this._explainText = ComponentFactory.Instance.creat("academyCommon.academyRequest.explainText");
    this._explainText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestApprenticeFrame.explainText");
    this.addToContent(this._explainText);
  }

  __onInpotClick(param1: MouseEvent): void {
    if (!this._isSelection) {
      this._inputText.setSelection(0, this._inputText.text.length);
      this._isSelection = true;
    }
    else {
      this._inputText.setFocus();
      this._isSelection = false;
    }
  }

  submit(): void {
    if (this._playerInfo.playerState.StateID == PlayerState.OFFLINE) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.state"));
      this.hide();
      return;
    }
    if (FilterWordManager.isGotForbiddenWords(this._inputText.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("im.IMView.inviteInfo1"));
      return;
    }
    SocketManager.Instance.out.sendAcademyMaster(this._playerInfo.ID, this._inputText.text);
    this.hide();
  }

}
$class(AcademyRequestApprenticeFrame, "ddt.view.academyCommon.academyRequest.AcademyRequestApprenticeFrame", {
  implements: [Disposeable],
});
