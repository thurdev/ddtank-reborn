// Gerado de `consortion/view/selfConsortia/TaxFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, int } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../../baglocked/BaglockedManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class TaxFrame extends Frame {
  declare _bg: Bitmap;
  declare _ownMoney: FilterFrameText;
  declare _moneyForRiches: FilterFrameText;
  declare _taxMoney: TextInput;
  declare _confirm: TextButton;
  declare _cancel: TextButton;
  declare leaveToFillAlert: BaseAlerFrame;
  declare confirmAlert: BaseAlerFrame;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.enterEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaTax.titleText");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.core.MyConsortiaTax.taxBG");
    this._ownMoney = ComponentFactory.Instance.creatComponentByStylename("core.MyConsortiaTax.totalTicketTxt");
    this._moneyForRiches = ComponentFactory.Instance.creatComponentByStylename("core.MyConsortiaTax.totalMoneyTxt");
    this._taxMoney = ComponentFactory.Instance.creatComponentByStylename("core.MyConsortiaTax.input");
    this._confirm = ComponentFactory.Instance.creatComponentByStylename("core.MyConsortiaTax.okBtn");
    this._cancel = ComponentFactory.Instance.creatComponentByStylename("core.MyConsortiaTax.cancelBtn");
    this.addToContent(this._bg);
    this.addToContent(this._ownMoney);
    this.addToContent(this._moneyForRiches);
    this.addToContent(this._taxMoney);
    this.addToContent(this._confirm);
    this.addToContent(this._cancel);
    this._taxMoney.textField.restrict = "0-9";
    this._taxMoney.textField.maxChars = 8;
    this._confirm.text = LanguageMgr.GetTranslation("ok");
    this._cancel.text = LanguageMgr.GetTranslation("cancel");
    this._confirm.enable = false;
  }

  initEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHanlder"));
    this._confirm.addEventListener(MouseEvent.CLICK, $m(this, "__confirmHanlder"));
    this._cancel.addEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._taxMoney.addEventListener(Event.CHANGE, $m(this, "__taxChangeHandler"));
    this._taxMoney.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__enterHanlder"));
  }

  removeEvent(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHanlder"));
    this._confirm.removeEventListener(MouseEvent.CLICK, $m(this, "__confirmHanlder"));
    this._cancel.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelHandler"));
    this._taxMoney.removeEventListener(Event.CHANGE, $m(this, "__taxChangeHandler"));
    this._taxMoney.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__enterHanlder"));
  }

  __addToStageHandler(param1: Event): void {
    this._taxMoney.setFocus();
    this._ownMoney.text = String(PlayerManager.Instance.Self.Money);
    this._moneyForRiches.text = "0";
    this._taxMoney.text = "";
  }

  __responseHanlder(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.ESC_CLICK || param1.responseCode == FrameEvent.CLOSE_CLICK) {
      this.dispose();
    }
  }

  __confirmHanlder(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: number = int(this._taxMoney.text);
    if (_loc2_ > PlayerManager.Instance.Self.Money) {
      this.leaveToFillAlert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
      LayerManager.Instance.addToLayer(this.leaveToFillAlert, LayerManager.STAGE_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
      this.leaveToFillAlert.addEventListener(FrameEvent.RESPONSE, $m(this, "__alertResponse"));
    }
    else if (Number(this._taxMoney.text) < 2) {
      this._taxMoney.text = "";
      this._confirm.enable = false;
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
    ObjectUtils.disposeObject(_loc2_);
    if (_loc2_.parent) {
      _loc2_.parent.removeChild(_loc2_);
    }
    _loc2_ = null;
  }

  sendSocketData(): void {
    var _loc1_: number = 0;
    if (this._taxMoney != null) {
      _loc1_ = int(this._taxMoney.text);
      SocketManager.Instance.out.sendConsortiaRichOffer(_loc1_);
      this.dispose();
    }
  }

  __cancelHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __taxChangeHandler(param1: Event): void {
    if (this._taxMoney.text == "") {
      this._confirm.enable = false;
      this._moneyForRiches.text = "0";
      return;
    }
    if (this._taxMoney.text == String(0)) {
      this._taxMoney.text = "";
      return;
    }
    this._confirm.enable = true;
    var _loc2_: number = int(this._taxMoney.text);
    if (_loc2_ >= PlayerManager.Instance.Self.Money) {
      this._taxMoney.text = String(PlayerManager.Instance.Self.Money);
    }
    this._moneyForRiches.text = String(Math.floor(Number(this._taxMoney.text) / 2));
  }

  __enterHanlder(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      this.__confirmHanlder(null);
    }
    if (param1.keyCode == Keyboard.ESCAPE) {
      SoundManager.instance.play("008");
      this.dispose();
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._bg = null;
    this._ownMoney = null;
    this._moneyForRiches = null;
    this._taxMoney = null;
    this._confirm = null;
    this._cancel = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TaxFrame, "consortion.view.selfConsortia.TaxFrame", {
  fields(this: TaxFrame) {
    this._bg ??= null;
    this._ownMoney ??= null;
    this._moneyForRiches ??= null;
    this._taxMoney ??= null;
    this._confirm ??= null;
    this._cancel ??= null;
    this.leaveToFillAlert ??= null;
    this.confirmAlert ??= null;
  },
});
