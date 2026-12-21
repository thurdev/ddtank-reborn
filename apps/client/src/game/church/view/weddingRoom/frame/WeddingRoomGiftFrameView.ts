// Gerado de `church/view/weddingRoom/frame/WeddingRoomGiftFrameView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, uint } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { PlayerManager } from "../../../../ddt/manager/PlayerManager";
import { SoundManager } from "../../../../ddt/manager/SoundManager";
import { ChurchManager } from "../../../../ddt/manager/ChurchManager";
import { Event } from "@ddt/flash/events/Event";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";

export class WeddingRoomGiftFrameView extends BaseAlerFrame {
  declare _bg: Bitmap;
  declare _alertInfo: AlertInfo;
  declare _txtMoney: FilterFrameText;

  constructor() {
    super();
    this.initialize();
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
    this._bg = ComponentFactory.Instance.creatBitmap("asset.church.room.giftFrameBgAsset");
    this.addToContent(this._bg);
    this._txtMoney = ComponentFactory.Instance.creat("church.weddingRoom.frame.WeddingRoomGiftFrameMoneyTextAsset");
    this._txtMoney.selectable = false;
    this.addToContent(this._txtMoney);
  }

  set txtMoney(param1: string) {
    this._txtMoney.text = param1;
  }

  setEvent(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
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
        this.dispose();
        ChurchManager.instance.dispatchEvent(new Event(ChurchManager.SUBMIT_REFUND));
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
    if (this.parent) {
      this.parent.removeChild(this);
    }
    this.dispatchEvent(new Event(Event.CLOSE));
  }

  removeEvent(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
  }

}
$class(WeddingRoomGiftFrameView, "church.view.weddingRoom.frame.WeddingRoomGiftFrameView", {
  fields(this: WeddingRoomGiftFrameView) {
    this._bg ??= null;
    this._alertInfo ??= null;
    this._txtMoney ??= null;
  },
  describe: "a:txtMoney:String:writeonly",
});
