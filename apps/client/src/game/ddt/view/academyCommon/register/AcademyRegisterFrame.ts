// Gerado de `ddt/view/academyCommon/register/AcademyRegisterFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { AcademyManager } from "../../../manager/AcademyManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { StringHelper } from "../../../../road7th/utils/StringHelper";
import { SoundManager } from "../../../manager/SoundManager";
import { FilterWordManager } from "../../../utils/FilterWordManager";
import { MessageTipManager } from "../../../manager/MessageTipManager";
import { SocketManager } from "../../../manager/SocketManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { SelectedCheckButton } from "../../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { TextArea } from "../../../../com/pickgliss/ui/text/TextArea";
import type { SelfInfo } from "../../../data/player/SelfInfo";

export class AcademyRegisterFrame extends BaseAlerFrame {
  declare _titleImage: ScaleFrameImage;
  declare _nicknameLabel: FilterFrameText;
  declare _nicknameField: FilterFrameText;
  declare _academyHonorLabel: FilterFrameText;
  declare _academyHonorField: FilterFrameText;
  declare _introductionLabel: FilterFrameText;
  declare _checkBox: SelectedCheckButton;
  declare _checkBoxLabel: FilterFrameText;
  declare _introductionField: TextArea;
  declare _alertInfo: AlertInfo;
  declare _selfInfo: SelfInfo;

  constructor() {
    super();
    this.initContainer();
    this.iniEvent();
  }

  initContainer(): void {
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.register.TitleTxt");
    this._alertInfo.enterEnable = true;
    this._alertInfo.escEnable = true;
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this._titleImage = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRegisterFrame.title");
    this._titleImage.setFrame(1);
    this.addToContent(this._titleImage);
    this._nicknameLabel = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRegisterFrame.NicknameLabel");
    this._nicknameLabel.text = LanguageMgr.GetTranslation("civil.register.NicknameLabel");
    this.addToContent(this._nicknameLabel);
    this._nicknameField = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRegisterFrame.NicknameField");
    this.addToContent(this._nicknameField);
    this._academyHonorLabel = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRegisterFrame.academyHonorLabel");
    this._academyHonorLabel.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.academyRequest.AcademyRegisterFrame.academyHonorLabel");
    this.addToContent(this._academyHonorLabel);
    this._academyHonorField = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRegisterFrame.academyHonorField");
    this.addToContent(this._academyHonorField);
    this._introductionLabel = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRegisterFrame.IntroductionLabel");
    this._introductionLabel.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.register.introductionLabel");
    this.addToContent(this._introductionLabel);
    this._introductionField = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRegisterFrame.IntroductionField");
    this._introductionField.text = LanguageMgr.GetTranslation("ddt.view.academyCommon.register.introductionFieldTxt");
    this.addToContent(this._introductionField);
    this._checkBoxLabel = ComponentFactory.Instance.creatComponentByStylename("academy.AcademyRegisterFrame.checkBoxLabel");
    this._checkBoxLabel.text = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.checkBox");
    this.addToContent(this._checkBoxLabel);
    this._checkBox = ComponentFactory.Instance.creatComponentByStylename("academyCommon.academyRequest.checkBoxBtn");
    this.addToContent(this._checkBox);
    if (AcademyManager.Instance.selfIsRegister) {
      this._checkBox.selected = AcademyManager.Instance.isSelfPublishEquip;
    }
    else {
      this._checkBox.selected = true;
    }
    this._selfInfo = PlayerManager.Instance.Self;
    this.update();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._introductionField.textField.setFocus();
    this._introductionField.textField.setSelection(this._introductionField.textField.length, this._introductionField.textField.length);
  }

  isAmend(param1: boolean): void {
    if (param1) {
      this._alertInfo.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.register.TitleTxtII");
      this.info = this._alertInfo;
      if (AcademyManager.Instance.selfDescribe != "" && AcademyManager.Instance.selfDescribe) {
        this._introductionField.text = AcademyManager.Instance.selfDescribe;
      }
    }
    else {
      this._alertInfo.title = LanguageMgr.GetTranslation("ddt.view.academyCommon.register.TitleTxt");
      this.info = this._alertInfo;
    }
  }

  update(): void {
    this._nicknameField.text = this._selfInfo.NickName;
    this._academyHonorField.text = this._selfInfo.honourOfMaster;
  }

  iniEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    this._checkBox.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxLabelClick"));
    this._introductionField.addEventListener(TextEvent.TEXT_INPUT, $m(this, "__limit"));
  }

  __limit(param1: TextEvent): void {
    StringHelper.checkTextFieldLength(this._introductionField.textField, 150);
  }

  __checkBoxLabelClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  __frameEvent(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        if (FilterWordManager.isGotForbiddenWords(this._introductionField.text)) {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("im.IMView.inviteInfo1"));
          return;
        }
        SocketManager.Instance.out.sendAcademyRegister(this._selfInfo.ID, this._checkBox.selected, this._introductionField.text, AcademyManager.Instance.selfIsRegister);
        AcademyManager.Instance.selfDescribe = this._introductionField.text;
        AcademyManager.Instance.isSelfPublishEquip = this._checkBox.selected;
        this.dispose();
        break;
      case FrameEvent.ESC_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.CANCEL_CLICK:
        this.dispose();
    }
  }

  dispose(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    if (this._titleImage) {
      ObjectUtils.disposeObject(this._titleImage);
      this._titleImage = null;
    }
    if (this._nicknameLabel) {
      ObjectUtils.disposeObject(this._nicknameLabel);
      this._nicknameLabel = null;
    }
    if (this._nicknameField) {
      ObjectUtils.disposeObject(this._nicknameField);
      this._nicknameField = null;
    }
    if (this._academyHonorLabel) {
      ObjectUtils.disposeObject(this._academyHonorLabel);
      this._academyHonorLabel = null;
    }
    if (this._academyHonorField) {
      ObjectUtils.disposeObject(this._academyHonorField);
      this._academyHonorField = null;
    }
    if (this._introductionLabel) {
      ObjectUtils.disposeObject(this._introductionLabel);
      this._introductionLabel = null;
    }
    if (this._introductionField) {
      this._introductionField.removeEventListener(TextEvent.TEXT_INPUT, $m(this, "__limit"));
      ObjectUtils.disposeObject(this._introductionField);
      this._introductionField = null;
    }
    if (this._checkBox) {
      this._checkBox.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxLabelClick"));
      ObjectUtils.disposeObject(this._checkBox);
      this._checkBox = null;
    }
    if (this._checkBoxLabel) {
      this._checkBoxLabel.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxLabelClick"));
      ObjectUtils.disposeObject(this._checkBoxLabel);
      this._checkBoxLabel = null;
    }
    super.dispose();
  }

}
$class(AcademyRegisterFrame, "ddt.view.academyCommon.register.AcademyRegisterFrame", {
  implements: [Disposeable],
  fields(this: AcademyRegisterFrame) {
    this._titleImage ??= null;
    this._nicknameLabel ??= null;
    this._nicknameField ??= null;
    this._academyHonorLabel ??= null;
    this._academyHonorField ??= null;
    this._introductionLabel ??= null;
    this._checkBox ??= null;
    this._checkBoxLabel ??= null;
    this._introductionField ??= null;
    this._alertInfo ??= null;
    this._selfInfo ??= null;
  },
});
