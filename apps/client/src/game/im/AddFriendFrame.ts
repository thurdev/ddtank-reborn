// Gerado de `im/AddFriendFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { ChatManager } from "../ddt/manager/ChatManager";
import { ChatEvent } from "../ddt/view/chat/ChatEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../ddt/manager/SoundManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { IMController } from "./IMController";
import { IMView } from "./IMView";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";

export class AddFriendFrame extends BaseAlerFrame {
  declare _inputText: FilterFrameText;
  declare _explainText: FilterFrameText;
  declare _hintText: FilterFrameText;
  declare _alertInfo: AlertInfo;
  declare _name: string;

  static readonly MAX_CHAES: number = 14;

  constructor() {
    super();
    this.initContainer();
    this.initEvent();
  }

  initContainer(): void {
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("tank.view.im.AddFriendFrame.add");
    this._alertInfo.enterEnable = true;
    this._alertInfo.escEnable = true;
    this._alertInfo.submitEnabled = false;
    this.info = this._alertInfo;
    this._inputText = ComponentFactory.Instance.creat("textinput");
    this._inputText.maxChars = AddFriendFrame.MAX_CHAES;
    this.addToContent(this._inputText);
    this._explainText = ComponentFactory.Instance.creat("IM.TextStyle");
    this._explainText.text = LanguageMgr.GetTranslation("tank.view.im.AddFriendFrame.name");
    this.addToContent(this._explainText);
    this._hintText = ComponentFactory.Instance.creat("IM.TextStyleII");
    this._hintText.text = LanguageMgr.GetTranslation("tank.view.im.AddBlackListFrame.chat");
    this.addToContent(this._hintText);
    this._name = "";
  }

  initEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__setFocus"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    this._inputText.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__fieldKeyDown"));
    this._inputText.addEventListener(Event.CHANGE, $m(this, "__inputTextChange"));
    ChatManager.Instance.output.contentField.addEventListener(ChatEvent.NICKNAME_CLICK_TO_OUTSIDE, $m(this, "__onNameClick"));
  }

  __inputTextChange(param1: Event = null): void {
    if (this._inputText.text != "") {
      this.submitButtonEnable = true;
    }
    else {
      this.submitButtonEnable = false;
    }
    this._name = this._inputText.text;
  }

  __onNameClick(param1: ChatEvent): void {
    this._inputText.text = String(param1.data);
    this.__inputTextChange(null);
  }

  __fieldKeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      if (this._name == "" || this._name == null) {
        return;
      }
      this.submit();
      SoundManager.instance.play("008");
    }
    else if (param1.keyCode == Keyboard.ESCAPE) {
      this.hide();
      SoundManager.instance.play("008");
    }
    param1.stopImmediatePropagation();
    param1.stopPropagation();
  }

  __frameEvent(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
        this.hide();
        SoundManager.instance.play("008");
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        SoundManager.instance.play("008");
        this.submit();
    }
  }

  submit(): void {
    if (this._name == "" || this._name == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("IMControl.addNullFriend"));
      return;
    }
    this.hide();
    IMController.Instance.addFriend(this._name);
  }

  hide(): void {
    this.dispose();
  }

  __setFocus(param1: Event): void {
    IMView.IS_SHOW_SUB = true;
    this._inputText.setFocus();
  }

  dispose(): void {
    if (this._inputText) {
      this._inputText.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__fieldKeyDown"));
    }
    ChatManager.Instance.output.contentField.removeEventListener(ChatEvent.NICKNAME_CLICK_TO_OUTSIDE, $m(this, "__onNameClick"));
    super.dispose();
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__setFocus"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    if (this._inputText) {
      this._inputText.dispose();
      this._inputText = null;
    }
    if (this._explainText) {
      this._explainText.dispose();
      this._explainText = null;
    }
    if (this._hintText) {
      this._hintText.dispose();
      this._hintText = null;
    }
    this._alertInfo = null;
    IMView.IS_SHOW_SUB = false;
  }

}
$class(AddFriendFrame, "im.AddFriendFrame", {
  implements: [Disposeable],
  fields(this: AddFriendFrame) {
    this._inputText ??= null;
    this._explainText ??= null;
    this._hintText ??= null;
    this._alertInfo ??= null;
    this._name ??= null;
  },
});
