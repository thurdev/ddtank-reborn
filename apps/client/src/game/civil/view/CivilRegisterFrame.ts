// Gerado de `civil/view/CivilRegisterFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { DisplayUtils } from "../../com/pickgliss/utils/DisplayUtils";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { TextEvent } from "@ddt/flash/events/TextEvent";
import { Event } from "@ddt/flash/events/Event";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StringHelper } from "../../road7th/utils/StringHelper";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { CivilModel } from "../CivilModel";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { TextArea } from "../../com/pickgliss/ui/text/TextArea";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";

export class CivilRegisterFrame extends Frame {
  declare _model: CivilModel;
  declare _state: number;
  declare _titleImage: ScaleFrameImage;
  declare _nicknameLabel: FilterFrameText;
  declare _nicknameField: FilterFrameText;
  declare _matrimonyLabel: FilterFrameText;
  declare _introductionLabel: FilterFrameText;
  declare _matrimonyField: FilterFrameText;
  declare _introductionField: TextArea;
  declare _publicEquipButton: SelectedCheckButton;
  declare _submitButton: TextButton;
  declare _cancelButton: TextButton;
  declare _isPublishEquip: boolean;
  declare _introduction: string;

  static readonly Modify: number = 1;
  static readonly Creat: number = 0;
  static _firstOpen: boolean = false;

  constructor() {
    super();
    this.configUI();
    this.addEvent();
    this.selfInfo();
    this.getSelfInfoForFirstIn();
  }

  get model(): CivilModel {
    return this._model;
  }

  set model(param1: CivilModel) {
    this._model = param1;
    this.updateView();
  }

  get state(): number {
    return this._state;
  }

  set state(param1: number) {
    param1 |= 0;
    this.titleText = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.titleText");
    if (this._state != param1) {
      this._state = param1;
      if (this._state == CivilRegisterFrame.Creat) {
        DisplayUtils.setFrame(this._titleImage, 1);
      }
      else if (this._state == CivilRegisterFrame.Modify) {
        DisplayUtils.setFrame(this._titleImage, 2);
        this.titleText = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.modify");
      }
    }
  }

  updateView(): void {
    this._nicknameField.text = PlayerManager.Instance.Self.NickName;
    if (PlayerManager.Instance.Self.IsMarried) {
      this._matrimonyField.text = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.married");
    }
    else {
      this._matrimonyField.text = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.marry");
    }
    if (PlayerManager.Instance.Self.MarryInfoID <= 0 || !PlayerManager.Instance.Self.MarryInfoID) {
      this.state = CivilRegisterFrame.Creat;
      this._introductionField.text = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.text");
      this._publicEquipButton.selected = true;
    }
    else {
      this.state = CivilRegisterFrame.Modify;
      this._introductionField.text = PlayerManager.Instance.Self.Introduction;
      this._publicEquipButton.selected = PlayerManager.Instance.Self.IsPublishEquit;
    }
  }

  configUI(): void {
    this._titleImage = ComponentFactory.Instance.creatComponentByStylename("civil.register.RegisterTitle");
    DisplayUtils.setFrame(this._titleImage, 1);
    this.addToContent(this._titleImage);
    this._nicknameLabel = ComponentFactory.Instance.creatComponentByStylename("civil.register.NicknameLabel");
    this._nicknameLabel.text = LanguageMgr.GetTranslation("civil.register.NicknameLabel");
    this.addToContent(this._nicknameLabel);
    this._nicknameField = ComponentFactory.Instance.creatComponentByStylename("civil.register.NicknameField");
    this.addToContent(this._nicknameField);
    this._matrimonyLabel = ComponentFactory.Instance.creatComponentByStylename("civil.register.MatrimonyLabel");
    this._matrimonyLabel.text = LanguageMgr.GetTranslation("civil.register.MatrimonyLabel");
    this.addToContent(this._matrimonyLabel);
    this._matrimonyField = ComponentFactory.Instance.creatComponentByStylename("civil.register.MatrimonyField");
    this.addToContent(this._matrimonyField);
    this._introductionLabel = ComponentFactory.Instance.creatComponentByStylename("civil.register.IntroductionLabel");
    this._introductionLabel.text = LanguageMgr.GetTranslation("civil.register.IntroductionLabel");
    this.addToContent(this._introductionLabel);
    this._introductionField = ComponentFactory.Instance.creatComponentByStylename("civil.register.IntroductionField");
    this.addToContent(this._introductionField);
    this._publicEquipButton = ComponentFactory.Instance.creatComponentByStylename("civil.register.PublicEquipButton");
    this._publicEquipButton.text = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.checkBox");
    this.addToContent(this._publicEquipButton);
    this._submitButton = ComponentFactory.Instance.creatComponentByStylename("civil.register.SubmitButton");
    this._submitButton.text = LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm");
    this.addToContent(this._submitButton);
    this._cancelButton = ComponentFactory.Instance.creatComponentByStylename("civil.register.CancelButton");
    this._cancelButton.text = LanguageMgr.GetTranslation("tank.view.DefyAfficheView.cancel");
    this.addToContent(this._cancelButton);
  }

  addEvent(): void {
    this._cancelButton.addEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
    this._submitButton.addEventListener(MouseEvent.CLICK, $m(this, "__onSubmitClick"));
    this._publicEquipButton.addEventListener(MouseEvent.CLICK, $m(this, "__onPublicEquipClick"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    PlayerManager.Instance.addEventListener(PlayerManager.CIVIL_SELFINFO_CHANGE, $m(this, "__getSelfInfo"));
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    this._introductionField.textField.addEventListener(TextEvent.TEXT_INPUT, $m(this, "__limit"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__toStage"));
  }

  __toStage(param1: Event): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__toStage"));
    StageReferance.stage.focus = this._introductionField.textField;
  }

  removeEvent(): void {
    if (this._cancelButton) {
      this._cancelButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onCloseClick"));
    }
    if (this._submitButton) {
      this._submitButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onSubmitClick"));
    }
    if (this._introductionField) {
      this._introductionField.textField.removeEventListener(TextEvent.TEXT_INPUT, $m(this, "__limit"));
    }
    if (this._publicEquipButton) {
      this._publicEquipButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onPublicEquipClick"));
    }
    PlayerManager.Instance.removeEventListener(PlayerManager.CIVIL_SELFINFO_CHANGE, $m(this, "__getSelfInfo"));
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__propertyChange"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__toStage"));
  }

  __onPublicEquipClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.ESC_CLICK:
        this.__onCloseClick(null);
        break;
      case FrameEvent.ENTER_CLICK:
        this.__onSubmitClick(null);
    }
  }

  __propertyChange(param1: PlayerPropertyEvent): void {
    if (param1.changedProperties.get("IsPublishEquit")) {
      this._publicEquipButton.selected = PlayerManager.Instance.Self.IsPublishEquit;
    }
    else if (param1.changedProperties.get("Introduction")) {
      this._introductionField.text = PlayerManager.Instance.Self.Introduction;
      this._introductionField.textField.setSelection(this._introductionField.textField.length, this._introductionField.textField.length);
    }
  }

  __getSelfInfo(param1: Event): void {
    this.selfInfo();
  }

  __limit(param1: TextEvent): void {
    StringHelper.checkTextFieldLength(this._introductionField.textField, 300);
  }

  __onSubmitClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._isPublishEquip = this._publicEquipButton.selected;
    if (FilterWordManager.isGotForbiddenWords(this._introductionField.text)) {
      this.__onCloseClick(null);
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.checkIntro"));
      return;
    }
    this._introduction = this._introductionField.text;
    if (this._state == CivilRegisterFrame.Creat) {
      this._model.registed = true;
      SocketManager.Instance.out.sendRegisterInfo(PlayerManager.Instance.Self.ID, this._isPublishEquip, this._introduction);
    }
    else {
      SocketManager.Instance.out.sendModifyInfo(this._isPublishEquip, this._introduction);
    }
    this._model.updateBtn();
    this.selfInfo();
    this.__onCloseClick(null);
  }

  __onCloseClick(param1: MouseEvent): void {
    super.__onCloseClick(param1);
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  getSelfInfoForFirstIn(): void {
    if (PlayerManager.Instance.Self.MarryInfoID != 0 && !CivilRegisterFrame._firstOpen) {
      SocketManager.Instance.out.sendForMarryInfo(PlayerManager.Instance.Self.MarryInfoID);
      CivilRegisterFrame._firstOpen = true;
    }
  }

  selfInfo(): void {
    if (PlayerManager.Instance.Self.MarryInfoID != 0) {
      this._publicEquipButton.selected = PlayerManager.Instance.Self.IsPublishEquit;
      this._introductionField.text = PlayerManager.Instance.Self.Introduction;
      this._introductionField.textField.setSelection(this._introductionField.textField.length, this._introductionField.textField.length);
    }
    else {
      this._publicEquipButton.selected = true;
      this._introductionField.text = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.text");
      this._introductionField.textField.setSelection(this._introductionField.textField.length, this._introductionField.textField.length);
    }
    if (PlayerManager.Instance.Self.IsMarried) {
      this._matrimonyField.text = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.married");
    }
    else {
      this._matrimonyField.text = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.marry");
    }
    this._publicEquipButton.selected = PlayerManager.Instance.Self.IsPublishEquit;
  }

  dispose(): void {
    this.removeEvent();
    if (this._titleImage) {
      ObjectUtils.disposeObject(this._titleImage);
      this._titleImage = null;
    }
    if (this._nicknameLabel) {
      ObjectUtils.disposeObject(this._nicknameLabel);
      this._nicknameLabel = null;
    }
    if (this._matrimonyLabel) {
      ObjectUtils.disposeObject(this._matrimonyLabel);
      this._matrimonyLabel = null;
    }
    if (this._introductionLabel) {
      ObjectUtils.disposeObject(this._introductionLabel);
      this._introductionLabel = null;
    }
    if (this._matrimonyField) {
      ObjectUtils.disposeObject(this._matrimonyField);
      this._matrimonyField = null;
    }
    if (this._introductionField) {
      ObjectUtils.disposeObject(this._introductionField);
      this._introductionField = null;
    }
    if (this._publicEquipButton) {
      ObjectUtils.disposeObject(this._publicEquipButton);
      this._publicEquipButton = null;
    }
    if (this._submitButton) {
      ObjectUtils.disposeObject(this._submitButton);
      this._submitButton = null;
    }
    if (this._cancelButton) {
      ObjectUtils.disposeObject(this._cancelButton);
      this._cancelButton = null;
    }
    super.dispose();
  }

}
$class(CivilRegisterFrame, "civil.view.CivilRegisterFrame", {
  implements: [Disposeable],
  fields(this: CivilRegisterFrame) {
    this._model ??= null;
    this._state ??= 0;
    this._titleImage ??= null;
    this._nicknameLabel ??= null;
    this._nicknameField ??= null;
    this._matrimonyLabel ??= null;
    this._introductionLabel ??= null;
    this._matrimonyField ??= null;
    this._introductionField ??= null;
    this._publicEquipButton ??= null;
    this._submitButton ??= null;
    this._cancelButton ??= null;
    this._isPublishEquip ??= false;
    this._introduction ??= null;
  },
  describe: "a:model:civil::CivilModel:readwrite;a:state:int:readwrite",
});
