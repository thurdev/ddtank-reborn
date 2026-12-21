// Gerado de `church/view/weddingRoomList/frame/WeddingRoomEnterInputPasswordView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Event } from "@ddt/flash/events/Event";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../../../ddt/manager/MessageTipManager";
import { SocketManager } from "../../../../ddt/manager/SocketManager";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import type { ChurchRoomInfo } from "../../../../ddt/data/ChurchRoomInfo";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../../com/pickgliss/ui/controls/TextInput";

export class WeddingRoomEnterInputPasswordView extends BaseAlerFrame {
  declare _churchRoomInfo: ChurchRoomInfo;
  declare _alertInfo: AlertInfo;
  declare _passwordLabel: FilterFrameText;
  declare _txtPassword: TextInput;

  constructor() {
    super();
    this.initialize();
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  set churchRoomInfo(param1: ChurchRoomInfo) {
    this._churchRoomInfo = param1;
  }

  setView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.title = LanguageMgr.GetTranslation("AlertDialog.Info");
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this.enterEnable = true;
    this._passwordLabel = ComponentFactory.Instance.creat("church.main.roomEnterRoomPasswordLabelAsset");
    this._passwordLabel.text = LanguageMgr.GetTranslation("tank.roomlist.RoomListIIPassInput.write1");
    this.addToContent(this._passwordLabel);
    this._txtPassword = ComponentFactory.Instance.creat("church.main.roomEnterRoomPasswordTextAsset");
    this._txtPassword.displayAsPassword = true;
    this._txtPassword.maxChars = 6;
    this._txtPassword.setFocus();
    this.addToContent(this._txtPassword);
  }

  removeView(): void {
    this._alertInfo = null;
    if (this._passwordLabel) {
      if (this._passwordLabel.parent) {
        this._passwordLabel.parent.removeChild(this._passwordLabel);
      }
      this._passwordLabel.dispose();
    }
    this._passwordLabel = null;
    if (this._txtPassword) {
      if (this._txtPassword.parent) {
        this._txtPassword.parent.removeChild(this._txtPassword);
      }
      this._txtPassword.dispose();
    }
    this._txtPassword = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._txtPassword.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "onKeyDown"));
    this._txtPassword.addEventListener(Event.CHANGE, $m(this, "onTxtPasswordChange"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._txtPassword.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "onKeyDown"));
    this._txtPassword.removeEventListener(Event.CHANGE, $m(this, "onTxtPasswordChange"));
  }

  onKeyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.enterRoomConfirm();
    }
  }

  onTxtPasswordChange(param1: Event): void {
    if (this._txtPassword.text != "") {
      this.submitButtonEnable = true;
    }
    else {
      this.submitButtonEnable = false;
    }
  }

  onFrameResponse(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.enterRoomConfirm();
    }
  }

  enterRoomConfirm(): void {
    this.submitButtonEnable = false;
    SoundManager.instance.play("008");
    if (this._txtPassword.text == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.roomlist.RoomListIIPassInput.write"));
      return;
    }
    SocketManager.Instance.out.sendEnterRoom(this._churchRoomInfo.id, this._txtPassword.text);
    this.dispose();
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this._txtPassword.setFocus();
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomEnterInputPasswordView, "church.view.weddingRoomList.frame.WeddingRoomEnterInputPasswordView", {
  fields(this: WeddingRoomEnterInputPasswordView) {
    this._churchRoomInfo ??= null;
    this._alertInfo ??= null;
    this._passwordLabel ??= null;
    this._txtPassword ??= null;
  },
  describe: "a:churchRoomInfo:ddt.data::ChurchRoomInfo:writeonly",
});
