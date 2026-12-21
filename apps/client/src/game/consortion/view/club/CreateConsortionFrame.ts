// Gerado de `consortion/view/club/CreateConsortionFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { StringHelper } from "../../../road7th/utils/StringHelper";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import { EquipType } from "../../../ddt/data/EquipType";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { FilterWordManager } from "../../../ddt/utils/FilterWordManager";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TextInput } from "../../../com/pickgliss/ui/controls/TextInput";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { QuickBuyFrame } from "../../../ddt/command/QuickBuyFrame";

export class CreateConsortionFrame extends Frame {
  declare _bg: Bitmap;
  declare _input: TextInput;
  declare _okBtn: TextButton;
  declare _cancelBtn: TextButton;
  declare _goldAlertFrame: BaseAlerFrame;
  declare _moneyAlertFrame: BaseAlerFrame;
  declare _quickBuyFrame: QuickBuyFrame;

  static readonly MIN_CREAT_CONSROTIA_LEVEL: number = 12;
  static readonly MIN_CREAT_CONSORTIA_MONEY: number = 500;
  static readonly MIN_CREAT_CONSORTIA_GOLD: number = 100000;

  constructor() {
    super();
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this.escEnable = true;
    this.disposeChildren = true;
    this.titleText = LanguageMgr.GetTranslation("tank.consortia.club.CreatConsortiaFrame.titleText");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.createConsortionFrame.BG");
    this._input = ComponentFactory.Instance.creatComponentByStylename("club.createConsortion.input");
    this._okBtn = ComponentFactory.Instance.creatComponentByStylename("createConsortionFrame.OKBtn");
    this._okBtn.text = LanguageMgr.GetTranslation("ok");
    this._cancelBtn = ComponentFactory.Instance.creatComponentByStylename("createConsortionFrame.cancelBtn");
    this._cancelBtn.text = LanguageMgr.GetTranslation("cancel");
    this.addToContent(this._bg);
    this.addToContent(this._input);
    this.addToContent(this._okBtn);
    this.addToContent(this._cancelBtn);
    this._okBtn.enable = false;
  }

  initEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._okBtn.addEventListener(MouseEvent.CLICK, $m(this, "__okFun"));
    this._cancelBtn.addEventListener(MouseEvent.CLICK, $m(this, "__cancelFun"));
    this._input.addEventListener(Event.CHANGE, $m(this, "__inputHandler"));
    this._input.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyboardHandler"));
  }

  removeEvent(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
    this._okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__okFun"));
    this._cancelBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__cancelFun"));
    this._input.removeEventListener(Event.CHANGE, $m(this, "__inputHandler"));
    this._input.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyboardHandler"));
  }

  createAction(): void {
    var _loc1_: BaseAlerFrame = null;
    this._input.text = StringHelper.trim(this._input.text);
    if (PlayerManager.Instance.Self.Money < CreateConsortionFrame.MIN_CREAT_CONSORTIA_MONEY) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("poorNote"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      _loc1_.moveEnable = false;
      _loc1_.addEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
      return;
    }
    if (PlayerManager.Instance.Self.Gold < CreateConsortionFrame.MIN_CREAT_CONSORTIA_GOLD) {
      this._goldAlertFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.GoldInadequate"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      this._goldAlertFrame.moveEnable = false;
      this._goldAlertFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
      return;
    }
    if (!this.checkCanCreatConsortia()) {
      return;
    }
    SocketManager.Instance.out.sendCreateConsortia(this._input.text);
    this.dispose();
  }

  __poorManResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

  __quickBuyResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    this._goldAlertFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__quickBuyResponse"));
    this._goldAlertFrame.dispose();
    this._goldAlertFrame = null;
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this._quickBuyFrame = ComponentFactory.Instance.creatCustomObject("core.QuickFrame");
      this._quickBuyFrame.itemID = EquipType.GOLD_BOX;
      this._quickBuyFrame.setTitleText(LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy"));
      LayerManager.Instance.addToLayer(this._quickBuyFrame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    }
  }

  checkCanCreatConsortia(): boolean {
    if (this._input.text == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.CreatConsortiaFrame.inputPlease"));
      return false;
    }
    if (PlayerManager.Instance.Self.Grade < CreateConsortionFrame.MIN_CREAT_CONSROTIA_LEVEL) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.CreatConsortiaFrame.yourGrade"));
      return false;
    }
    if (FilterWordManager.isGotForbiddenWords(this._input.text, "name")) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.club.CreatConsortiaFrame.consortiaName"));
      return false;
    }
    return true;
  }

  __addToStageHandler(param1: Event): void {
    this._input.setFocus();
  }

  __responseHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
        this.createAction();
    }
  }

  __okFun(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.createAction();
  }

  __cancelFun(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __inputHandler(param1: Event): void {
    if (this._input.text != "") {
      this._okBtn.enable = true;
    }
    else {
      this._okBtn.enable = false;
    }
    StringHelper.checkTextFieldLength(this._input.textField, 12);
  }

  __keyboardHandler(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      this.createAction();
    }
  }

  dispose(): void {
    this.removeEvent();
    super.dispose();
    this._bg = null;
    this._input = null;
    this._okBtn = null;
    this._cancelBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(CreateConsortionFrame, "consortion.view.club.CreateConsortionFrame", {
  fields(this: CreateConsortionFrame) {
    this._bg ??= null;
    this._input ??= null;
    this._okBtn ??= null;
    this._cancelBtn ??= null;
    this._goldAlertFrame ??= null;
    this._moneyAlertFrame ??= null;
    this._quickBuyFrame ??= null;
  },
});
