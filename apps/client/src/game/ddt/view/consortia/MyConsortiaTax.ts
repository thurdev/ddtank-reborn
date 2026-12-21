// Gerado de `ddt/view/consortia/MyConsortiaTax.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PlayerManager } from "../../manager/PlayerManager";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SocketManager } from "../../manager/SocketManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { LeavePageManager } from "../../manager/LeavePageManager";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class MyConsortiaTax extends Frame {
  declare _input: number;
  declare _money: number;
  declare _okBtn: TextButton;
  declare _cancelBtn: TextButton;
  declare _totalTicketTxt: FilterFrameText;
  declare _inputTicket: TextInput;
  declare _totalMoneyTxt: FilterFrameText;
  declare leaveToFillAlert: BaseAlerFrame;
  declare confirmAlert: BaseAlerFrame;

  constructor() {
    super();
    this.addEvent();
  }

  init(): void {
    super.init();
    this.escEnable = true;
    this.enterEnable = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaTax.titleText");
    var _loc1_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.core.MyConsortiaTax.taxBG");
    this.addToContent(_loc1_);
    this._okBtn = ComponentFactory.Instance.creat("core.MyConsortiaTax.okBtn");
    this._okBtn.text = LanguageMgr.GetTranslation("ok");
    this.addToContent(this._okBtn);
    this._okBtn.enable = false;
    this._cancelBtn = ComponentFactory.Instance.creat("core.MyConsortiaTax.cancelBtn");
    this._cancelBtn.text = LanguageMgr.GetTranslation("cancel");
    this.addToContent(this._cancelBtn);
    this._totalTicketTxt = ComponentFactory.Instance.creat("core.MyConsortiaTax.totalTicketTxt");
    this.addToContent(this._totalTicketTxt);
    this._inputTicket = ComponentFactory.Instance.creat("core.MyConsortiaTax.input");
    this._inputTicket.textField.restrict = "0-9";
    this.addToContent(this._inputTicket);
    this._totalMoneyTxt = ComponentFactory.Instance.creat("core.MyConsortiaTax.totalMoneyTxt");
    this.addToContent(this._totalMoneyTxt);
    this._totalTicketTxt.selectable = false;
    this._totalMoneyTxt.selectable = false;
    this._totalMoneyTxt.mouseEnabled = false;
    this._totalMoneyTxt.text = "0";
    if (PlayerManager.Instance.Self.Money == 0) {
      this._okBtn.enable = false;
      this._inputTicket.textField.restrict = "";
    }
  }

  addEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__sendOffer"));
    this._cancelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__cancel"));
    this._inputTicket.addEventListener(Event.CHANGE, $m(this, "__input"));
    this._inputTicket.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__displayCursor"));
    this._inputTicket.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyResponse"));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    if (this._okBtn) {
      this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__sendOffer"));
    }
    if (this._cancelBtn) {
      this._cancelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__cancel"));
    }
    if (this._inputTicket) {
      this._inputTicket.removeEventListener(Event.CHANGE, $m(this, "__input"));
      this._inputTicket.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__displayCursor"));
      this._inputTicket.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyResponse"));
    }
  }

  __keyResponse(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      this.__sendOffer(null);
    }
  }

  sendSocketData(): void {
    var _loc1_: number = int(this._inputTicket.text);
    SocketManager.Instance.out.sendConsortiaRichOffer(_loc1_);
    this._totalMoneyTxt.text = "0";
    this._okBtn.enable = false;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  isTex(param1: boolean = true): boolean {
    if (PlayerManager.Instance.Self.Money == 0 && param1) {
      this._inputTicket.text = "";
      this._inputTicket.textField.restrict = "";
      this._okBtn.enable = false;
      return false;
    }
    this._inputTicket.textField.restrict = "0-9";
    return true;
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    if (this._okBtn) {
      ObjectUtils.disposeObject(this._okBtn);
    }
    this._okBtn = null;
    if (this._cancelBtn) {
      ObjectUtils.disposeObject(this._cancelBtn);
    }
    this._cancelBtn = null;
    if (this._totalTicketTxt) {
      ObjectUtils.disposeObject(this._totalTicketTxt);
    }
    this._totalTicketTxt = null;
    if (this._inputTicket) {
      ObjectUtils.disposeObject(this._inputTicket);
    }
    this._inputTicket = null;
    if (this._totalMoneyTxt) {
      ObjectUtils.disposeObject(this._totalMoneyTxt);
    }
    this._totalMoneyTxt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  set TextInput(param1: string) {
    this._inputTicket.text = param1;
    this._totalMoneyTxt.text = "0";
  }

  __addToStageHandler(param1: Event): void {
    if (this.stage) {
      this.stage.focus = this._inputTicket.textField;
    }
    this._totalTicketTxt.text = PlayerManager.Instance.Self.Money + "";
  }

  __sendOffer(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: number = int(this._inputTicket.text);
    if (_loc2_ > PlayerManager.Instance.Self.Money) {
      this.leaveToFillAlert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
      LayerManager.Instance.addToLayer(this.leaveToFillAlert, LayerManager.STAGE_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
      this.leaveToFillAlert.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
    }
    else if (Number(this._inputTicket.text) < 2) {
      this._inputTicket.text = "";
      this._okBtn.enable = false;
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaTax.input"));
    }
    else {
      this.confirmAlert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaTax.info"), LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaTax.sure"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      this.confirmAlert.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
    }
  }

  __alertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      if (_loc2_ == this.leaveToFillAlert) {
        LeavePageManager.leaveToFillPath();
      }
      else if (_loc2_ == this.confirmAlert) {
        this.sendSocketData();
      }
    }
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
    if (_loc2_.parent) {
      _loc2_.parent.removeChild(_loc2_);
    }
    ObjectUtils.disposeObject(_loc2_);
    _loc2_ = null;
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __cancel(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __input(param1: Event): void {
    this._okBtn.enable = true;
    if (!this.isTex()) {
      return;
    }
    var _loc2_: number = int(this._inputTicket.text);
    this._inputTicket.textField.maxChars = 8;
    if (_loc2_ <= PlayerManager.Instance.Self.Money) {
      if (this._inputTicket.text == "") {
        this._okBtn.enable = false;
      }
      this._inputTicket.textField.restrict = "0-9";
    }
    else {
      this._inputTicket.text = String(PlayerManager.Instance.Self.Money);
    }
    if (_loc2_ == 0) {
      this._okBtn.enable = false;
      this._inputTicket.text = "";
    }
    this._money = Number(($as(param1.currentTarget, this.TextInput)).text) / 2;
    this._totalMoneyTxt.text = String(Math.floor(this._money));
  }

  __displayCursor(param1: Event): void {
    this.isTex(false);
    this._inputTicket.setFocus();
    this._inputTicket.text = "";
    this._totalMoneyTxt.text = "0";
    this._okBtn.enable = false;
  }

}
$class(MyConsortiaTax, "ddt.view.consortia.MyConsortiaTax", {
  fields(this: MyConsortiaTax) {
    this._input ??= 0;
    this._money ??= NaN;
    this._okBtn ??= null;
    this._cancelBtn ??= null;
    this._totalTicketTxt ??= null;
    this._inputTicket ??= null;
    this._totalMoneyTxt ??= null;
    this.leaveToFillAlert ??= null;
    this.confirmAlert ??= null;
  },
  describe: "a:TextInput:String:writeonly",
});
