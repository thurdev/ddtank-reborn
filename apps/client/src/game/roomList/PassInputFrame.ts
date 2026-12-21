// Gerado de `roomList/PassInputFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { AlertInfo } from "../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../ddt/manager/SoundManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { StateManager } from "../ddt/manager/StateManager";
import { StateType } from "../ddt/states/StateType";
import { SocketManager } from "../ddt/manager/SocketManager";
import type { TextInput } from "../com/pickgliss/ui/controls/TextInput";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class PassInputFrame extends BaseAlerFrame {
  declare _passInputText: TextInput;
  declare _explainText: Bitmap;
  declare _ID: number;

  constructor() {
    super();
    this.initContainer();
    this.initEvent();
  }

  initContainer(): void {
    var _loc1_: AlertInfo = new AlertInfo();
    _loc1_.title = LanguageMgr.GetTranslation("AlertDialog.Info");
    this.info = _loc1_;
    this._passInputText = ComponentFactory.Instance.creat("roomList.passInputFrame.passTextinput");
    this._passInputText.text = "";
    this._passInputText.textField.restrict = "0-9 A-Z a-z";
    this._passInputText.displayAsPassword = true;
    this.addToContent(this._passInputText);
    this._explainText = ComponentFactory.Instance.creatBitmap("asset.roomList.inputPass");
    this.addToContent(this._explainText);
  }

  initEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEvent"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addStage"));
    this._passInputText.addEventListener(Event.CHANGE, $m(this, "__input"));
    this._passInputText.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__KeyDown"));
  }

  __KeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.submit();
    }
  }

  __addStage(param1: Event): void {
    if (this._passInputText) {
      this.submitButtonEnable = false;
      this._passInputText.setFocus();
    }
  }

  __frameEvent(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.hide();
        break;
      case FrameEvent.SUBMIT_CLICK:
      case FrameEvent.ENTER_CLICK:
        this.submit();
    }
  }

  submit(): void {
    SoundManager.instance.play("008");
    if (this._passInputText.text == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIIPassInput.write"));
      return;
    }
    if (StateManager.currentStateType == StateType.ROOM_LIST) {
      SocketManager.Instance.out.sendGameLogin(1, -1, this._ID, this._passInputText.text);
    }
    else {
      SocketManager.Instance.out.sendGameLogin(2, -1, this._ID, this._passInputText.text);
    }
    this.hide();
  }

  get ID(): number {
    return this._ID;
  }

  set ID(param1: number) {
    param1 |= 0;
    this._ID = param1;
  }

  hide(): void {
    this.dispose();
  }

  __input(param1: Event): void {
    if (this._passInputText.text != "") {
      this.submitButtonEnable = true;
    }
    else {
      this.submitButtonEnable = false;
    }
  }

  dispose(): void {
    super.dispose();
    this._passInputText.dispose();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(PassInputFrame, "roomList.PassInputFrame", {
  implements: [Disposeable],
  fields(this: PassInputFrame) {
    this._passInputText ??= null;
    this._explainText ??= null;
    this._ID ??= 0;
  },
  describe: "a:ID:int:readwrite",
});
