// Gerado de `church/view/weddingRoom/frame/WeddingRoomGiftFrameForGuest.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, uint } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { FocusEvent } from "@ddt/flash/events/FocusEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { AlertManager } from "../../../../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../../../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import type { ChurchRoomController } from "../../../controller/ChurchRoomController";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";

export class WeddingRoomGiftFrameForGuest extends BaseAlerFrame {
  declare _controller: ChurchRoomController;
  declare _bg: Bitmap;
  declare _alertInfo: AlertInfo;
  declare _txtMoney: FilterFrameText;
  declare _alertConfirm: BaseAlerFrame;

  static readonly RESTRICT: string = "0-9";
  static readonly DEFAULT: string = "100";

  constructor() {
    super();
    this.initialize();
  }

  get controller(): ChurchRoomController {
    return this._controller;
  }

  set controller(param1: ChurchRoomController) {
    this._controller = param1;
  }

  initialize(): void {
    this.setView();
    this.setEvent();
  }

  setView(): void {
    this.cancelButtonStyle = "core.simplebt";
    this.submitButtonStyle = "core.simplebt";
    this._alertInfo = new AlertInfo();
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.room.giftFrameBgAssetForGuest");
    this.addToContent(this._bg);
    this._txtMoney = ComponentFactory.Instance.creat("church.weddingRoom.frame.WeddingRoomGiftFrameMoneyTextAssetForGuest");
    this._txtMoney.maxChars = 8;
    this._txtMoney.restrict = WeddingRoomGiftFrameForGuest.RESTRICT;
    this._txtMoney.text = WeddingRoomGiftFrameForGuest.DEFAULT;
    this.addToContent(this._txtMoney);
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._txtMoney.addEventListener(FocusEvent.MOUSE_FOCUS_CHANGE, $m(this, "__focusOut"));
    this._txtMoney.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  __keyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == Keyboard.ENTER) {
      param1.stopImmediatePropagation();
      SoundManager.instance.play("008");
      this.confirmSubmit();
    }
  }

  __focusOut(param1: FocusEvent): void {
    this.checkMoney();
  }

  checkMoney(): void {
    var _loc1_: number = uint(Math.floor(PlayerManager.Instance.Self.Money / 100));
    var _loc2_: number = Math.ceil(Number(this._txtMoney.text) / 100) == 0 ? uint(uint(1)) : uint(uint(Math.ceil(Number(this._txtMoney.text) / 100)));
    if (_loc2_ >= _loc1_) {
      _loc2_ = _loc1_;
    }
    this._txtMoney.text = String(_loc2_ * 100);
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.confirmSubmit();
    }
  }

  confirmSubmit(): void {
    this.checkMoney();
    this._alertConfirm = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("tank.consortia.myconsortia.frame.MyConsortiaTax.info"), LanguageMgr.GetTranslation("church.churchScene.frame.PresentFrame.confirm") + this._txtMoney.text + LanguageMgr.GetTranslation("tank.view.emailII.EmailIIDiamondView.money"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
    this._alertConfirm.addEventListener(FrameEvent.RESPONSE, $m(this, "confirm"));
  }

  confirm(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        ObjectUtils.disposeObject(param1.target);
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this._controller.giftSubmit(uint(this._txtMoney.text));
        this.dispose();
    }
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  removeView(): void {
    this._alertInfo = null;
    if (this._bg) {
      if (this._bg.parent) {
        this._bg.parent.removeChild(this._bg);
      }
      this._bg.bitmapData.dispose();
      this._bg.bitmapData = null;
    }
    this._bg = null;
    if (this._txtMoney) {
      if (this._txtMoney.parent) {
        this._txtMoney.parent.removeChild(this._txtMoney);
      }
      this._txtMoney.dispose();
    }
    this._txtMoney = null;
    if (this._alertConfirm) {
      if (this._alertConfirm.parent) {
        this._alertConfirm.parent.removeChild(this._alertConfirm);
      }
      this._alertConfirm.dispose();
    }
    this._alertConfirm = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    if (this._txtMoney) {
      this._txtMoney.removeEventListener(FocusEvent.MOUSE_FOCUS_CHANGE, $m(this, "__focusOut"));
    }
    if (this._alertConfirm) {
      this._alertConfirm.removeEventListener(FrameEvent.RESPONSE, $m(this, "confirm"));
    }
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomGiftFrameForGuest, "church.view.weddingRoom.frame.WeddingRoomGiftFrameForGuest", {
  fields(this: WeddingRoomGiftFrameForGuest) {
    this._controller ??= null;
    this._bg ??= null;
    this._alertInfo ??= null;
    this._txtMoney ??= null;
    this._alertConfirm ??= null;
  },
  describe: "a:controller:church.controller::ChurchRoomController:readwrite",
});
