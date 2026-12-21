// Gerado de `ddt/view/academyCommon/academyRequest/AcademyAnswerMasterFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { AcademyRequestMasterFrame } from "./AcademyRequestMasterFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { SoundManager } from "../../../manager/SoundManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PlayerInfoViewControl } from "../../../../bagAndInfo/info/PlayerInfoViewControl";
import { PlayerManager } from "../../../manager/PlayerManager";
import { SocketManager } from "../../../manager/SocketManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { BaseButton } from "../../../../com/pickgliss/ui/controls/BaseButton";
import type { Point } from "@ddt/flash/geom/Point";

export class AcademyAnswerMasterFrame extends AcademyRequestMasterFrame {
  declare _messageText: FilterFrameText;
  declare _uid: number;
  declare _name: string;
  declare _message: string;
  declare _nameLabel: TextFormat;
  declare _lookBtn: BaseButton;
  declare _cancelBtn: BaseButton;

  static readonly BINGIN_INDEX: number = 8;

  constructor() {
    super();
  }

  show(): void {
    SoundManager.instance.play("008");
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  initContent(): void {
    var _loc1_: Point = null;
    _loc1_ = null;
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRequestApprenticeFrame.title");
    this._alertInfo.showCancel = this._alertInfo.showSubmit = this._alertInfo.enterEnable = this.enterEnable = false;
    this.info = this._alertInfo;
    _loc1_ = ComponentFactory.Instance.creatCustomObject("AcademyAnswerMasterFrame.inputPos");
    this._inputBG = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.inputBg");
    this.addToContent(this._inputBG);
    this._inputBG.y = _loc1_.x;
    this._messageText = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.MessageText");
    this.addToContent(this._messageText);
    this._messageText.y = _loc1_.y;
    this._explainText = ComponentFactory.Instance.creat("academyCommon.academyRequest.explainText");
    this.addToContent(this._explainText);
    this._nameLabel = ComponentFactory.Instance.model.getSet("academyCommon.academyRequest.explainNameTextTF");
    this._lookBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyAnswerApprenticeFrame.LookButton");
    this.addToContent(this._lookBtn);
    this._cancelBtn = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRequestApprenticeFrame.submitButton");
    this.addToContent(this._cancelBtn);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
    this._lookBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onLookBtnClick"));
    this._cancelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onCancelBtnClick"));
  }

  __onCancelBtnClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this.submit();
  }

  __onLookBtnClick(param1: MouseEvent): void {
    SoundManager.instance.playButtonSound();
    this.lookUpEquip();
  }

  __onResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
        this.lookUpEquip();
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.hide();
        break;
      case FrameEvent.CANCEL_CLICK:
        this.submit();
    }
  }

  setMessage(param1: number, param2: string, param3: string): void {
    param1 |= 0;
    this._uid = param1;
    this._name = param2;
    this._message = param3;
    this.update();
  }

  update(): void {
    this._messageText.text = this._message;
    this._explainText.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyAnswerMasterFrame.AnswerMaster", this._name);
    this._explainText.setTextFormat(this._nameLabel, AcademyAnswerMasterFrame.BINGIN_INDEX, this._name.length + AcademyAnswerMasterFrame.BINGIN_INDEX);
  }

  lookUpEquip(): void {
    PlayerInfoViewControl.viewByID(this._uid, PlayerManager.Instance.Self.ZoneID);
  }

  submit(): void {
    SocketManager.Instance.out.sendAcademyMasterConfirm(true, this._uid);
    this.dispose();
  }

  hide(): void {
    SocketManager.Instance.out.sendAcademyMasterConfirm(false, this._uid);
    this.dispose();
  }

  dispose(): void {
    if (this._messageText) {
      ObjectUtils.disposeObject(this._messageText);
      this._messageText = null;
    }
    if (this._lookBtn) {
      this._lookBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onLookBtnClick"));
      ObjectUtils.disposeObject(this._lookBtn);
      this._lookBtn = null;
    }
    if (this._cancelBtn) {
      this._cancelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onCancelBtnClick"));
      ObjectUtils.disposeObject(this._cancelBtn);
      this._lookBtn = null;
    }
    this._nameLabel = null;
    super.dispose();
  }

}
$class(AcademyAnswerMasterFrame, "ddt.view.academyCommon.academyRequest.AcademyAnswerMasterFrame", {
  implements: [Disposeable],
  fields(this: AcademyAnswerMasterFrame) {
    this._messageText ??= null;
    this._uid ??= 0;
    this._name ??= null;
    this._message ??= null;
    this._nameLabel ??= null;
    this._lookBtn ??= null;
    this._cancelBtn ??= null;
  },
});
