// Gerado de `roomList/LookupRoomFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../ddt/manager/SoundManager";
import { IMEManager } from "../ddt/manager/IMEManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { SocketManager } from "../ddt/manager/SocketManager";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Image } from "../com/pickgliss/ui/image/Image";
import type { SelectedCheckButton } from "../com/pickgliss/ui/controls/SelectedCheckButton";

export class LookupRoomFrame extends BaseAlerFrame {
  declare _idInputText: TextInput;
  declare _passInputText: TextInput;
  declare _passBGII: Bitmap;
  declare _explainText: Image;
  declare _explainTextII: Bitmap;
  declare _checkBox: SelectedCheckButton;

  constructor() {
    super();
    this.initContainer();
    this.initEvent();
  }

  initContainer(): void {
    this.escEnable = true;
    this.enterEnable = true;
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("tank.roomlist.RoomListIIFindRoomPanel.search");
    this.info = _loc1_;
    this._idInputText = ComponentFactory.Instance.creat("roomList.RoomList.IDTextinput");
    this._idInputText.text = "";
    this._idInputText.textField.restrict = "0-9";
    this._idInputText.textField.wordWrap = false;
    this._idInputText.textField.autoSize = "none";
    this._idInputText.textField.width = 135;
    this.addToContent(this._idInputText);
    this._passInputText = ComponentFactory.Instance.creat("roomList.RoomList.passTextinput");
    this._passInputText.text = "";
    this._passInputText.textField.restrict = "0-9 A-Z a-z";
    this._passInputText.textField.wordWrap = false;
    this._passInputText.textField.width = 135;
    this._passInputText.displayAsPassword = true;
    this.addToContent(this._passInputText);
    this._explainText = ComponentFactory.Instance.creatComponentByStylename("roomList.LookUpView.Pass");
    this._explainText.buttonMode = true;
    this.addToContent(this._explainText);
    this._explainTextII = ComponentFactory.Instance.creatBitmap("asset.roomList.inputID");
    this.addToContent(this._explainTextII);
    this._passBGII = ComponentFactory.Instance.creatBitmap("asset.roomList.gray");
    this.addToContent(this._passBGII);
    this._checkBox = ComponentFactory.Instance.creat("roomList.pvpRoomList.checkBoxBtn");
    this.addToContent(this._checkBox);
  }

  initEvent(): void {
    this._checkBox.addEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._explainText.addEventListener(MouseEvent.CLICK, $m(this, "__explainText"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addStage"));
    this._idInputText.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onkeyDown"));
    this._passInputText.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onkeyDown"));
  }

  __onkeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      SoundManager.instance.play("008");
      this.submit();
    }
  }

  __explainText(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._checkBox.selected = !this._checkBox.selected;
    this._passBGII.visible = !this._checkBox.selected;
    this._passInputText.visible = this._checkBox.selected;
    this._passInputText.text = "";
    if (this._checkBox.selected) {
      this._passInputText.setFocus();
    }
    else {
      this._idInputText.setFocus();
    }
  }

  __addStage(param1: Event): void {
    IMEManager.disable();
    if (this._idInputText) {
      this._idInputText.setFocus();
    }
  }

  __frameEvent(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.hide();
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.submit();
    }
  }

  submit(): void {
    if (this.stage) {
      if (this._idInputText.text == "") {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIIFindRoomPanel.id"));
        return;
      }
      if (StateManager.currentStateType == StateType.DUNGEON_LIST) {
        SocketManager.Instance.out.sendGameLogin(2, -1, int(this._idInputText.text), this._passInputText.text);
      }
      else {
        SocketManager.Instance.out.sendGameLogin(1, -1, int(this._idInputText.text), this._passInputText.text);
      }
    }
    this.hide();
  }

  hide(): void {
    this.dispose();
  }

  __checkBoxClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._passBGII.visible = !this._checkBox.selected;
    this._passInputText.visible = this._checkBox.selected;
    this._passInputText.text = "";
    if (this._checkBox.selected) {
      this._passInputText.setFocus();
    }
    else {
      this._idInputText.setFocus();
    }
  }

  dispose(): void {
    this._checkBox.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this._explainText.removeEventListener(MouseEvent.CLICK, $m(this, "__checkBoxClick"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addStage"));
    this._idInputText.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onkeyDown"));
    this._passInputText.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__onkeyDown"));
    this._checkBox.dispose();
    this._idInputText.dispose();
    this._passInputText.dispose();
    super.dispose();
  }

}
$class(LookupRoomFrame, "roomList.LookupRoomFrame", {
  implements: [Disposeable],
  fields(this: LookupRoomFrame) {
    this._idInputText ??= null;
    this._passInputText ??= null;
    this._passBGII ??= null;
    this._explainText ??= null;
    this._explainTextII ??= null;
    this._checkBox ??= null;
  },
});
