// Gerado de `ddt/view/academyCommon/academyRequest/AcademyRequestMasterFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../manager/SoundManager";
import { PlayerState } from "../../../data/player/PlayerState";
import { MessageTipManager } from "../../../manager/MessageTipManager";
import { FilterWordManager } from "../../../utils/FilterWordManager";
import { SocketManager } from "../../../manager/SocketManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { ScaleBitmapImage } from "../../../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { BasePlayer } from "../../../data/player/BasePlayer";

export class AcademyRequestMasterFrame extends BaseAlerFrame {
  declare _inputText: FilterFrameText;
  declare _explainText: FilterFrameText;
  declare _inputBG: ScaleBitmapImage;
  declare _alertInfo: AlertInfo;
  declare _playerInfo: BasePlayer;
  declare _isSelection: boolean;

  static readonly MAX_CHAES: number = 30;

  constructor() {
    super();
    this.initContent();
    this.initEvent();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  initContent(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestMasterFrame.title");
    this._alertInfo.submitLabel = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestMasterFrame.submitLabel");
    this._alertInfo.showCancel = false;
    this.info = this._alertInfo;
    this._inputBG = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.inputBg");
    this.addToContent(this._inputBG);
    this._inputText = ComponentFactory.Instance.creat("academyCommon.academyRequest.inputxt");
    this._inputText.maxChars = AcademyRequestMasterFrame.MAX_CHAES;
    this._inputText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestMasterFrame.account");
    this.addToContent(this._inputText);
    this._explainText = ComponentFactory.Instance.creat("academyCommon.academyRequest.explainText");
    this._explainText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestMasterFrame.explainText");
    this.addToContent(this._explainText);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    if (this._inputText) {
      this._inputText.addEventListener(MouseEvent.CLICK, $m(this, "__onInpotClick"));
    }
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

  setInfo(param1: BasePlayer): void {
    this._playerInfo = param1;
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.submit();
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
        this.hide();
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
    SocketManager.Instance.out.sendAcademyApprentice(this._playerInfo.ID, this._inputText.text);
    this.hide();
  }

  hide(): void {
    this.dispose();
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    if (this._inputText) {
      this._inputText.removeEventListener(MouseEvent.CLICK, $m(this, "__onInpotClick"));
      ObjectUtils.disposeObject(this._inputText);
      this._inputText = null;
    }
    if (this._explainText) {
      ObjectUtils.disposeObject(this._explainText);
      this._explainText = null;
    }
    if (this._inputBG) {
      ObjectUtils.disposeObject(this._inputBG);
      this._inputBG = null;
    }
    super.dispose();
  }

}
$class(AcademyRequestMasterFrame, "ddt.view.academyCommon.academyRequest.AcademyRequestMasterFrame", {
  implements: [Disposeable],
  fields(this: AcademyRequestMasterFrame) {
    this._inputText ??= null;
    this._explainText ??= null;
    this._inputBG ??= null;
    this._alertInfo ??= null;
    this._playerInfo ??= null;
    this._isSelection = false;
  },
});
