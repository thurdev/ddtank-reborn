// Gerado de `auctionHouse/view/AuctionSellLeftAler.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AuctionSellEvent } from "../event/AuctionSellEvent";
import type { ChurchRoomListController } from "../../church/controller/ChurchRoomListController";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class AuctionSellLeftAler extends BaseAlerFrame {
  declare _controller: ChurchRoomListController;
  declare _alertInfo: AlertInfo;
  declare _bg: Bitmap;
  declare _btn1: BaseButton;
  declare _btn2: BaseButton;
  declare _inputText: FilterFrameText;
  declare _maxNum: number;
  declare _minNum: number;
  declare _nowNum: number;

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
    this._alertInfo = new AlertInfo("", LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._btn1 = ComponentFactory.Instance.creat("auctionHouse.SellLeftAlerBt1");
    this._btn2 = ComponentFactory.Instance.creat("auctionHouse.SellLeftAlerBt2");
    this._bg = ComponentFactory.Instance.creat("asset.auctionHouse.SellLeftAlerBg");
    this._inputText = ComponentFactory.Instance.creat("auctionHouse.SellLeftAlerInputText");
    this._inputText.restrict = "0-9";
    this.addToContent(this._bg);
    this.addToContent(this._btn1);
    this.addToContent(this._btn2);
    this.addToContent(this._inputText);
    this.upSee();
  }

  show(param1: number = 5, param2: number = 1): void {
    param1 |= 0; param2 |= 0;
    this._maxNum = param1;
    this._minNum = param2;
    this._nowNum = this._maxNum;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this.upSee();
  }

  upSee(): void {
    this._inputText.text = this._nowNum.toString();
    this._upbtView();
  }

  removeView(): void {
  }

  setEvent(): void {
    this._inputText.addEventListener(Event.CHANGE, $m(this, "_changeInput"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._btn1.addEventListener(MouseEvent.CLICK, $m(this, "click_btn1"));
    this._btn2.addEventListener(MouseEvent.CLICK, $m(this, "click_btn2"));
  }

  removeEvent(): void {
    this._inputText.removeEventListener(Event.CHANGE, $m(this, "_changeInput"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._btn1.removeEventListener(MouseEvent.CLICK, $m(this, "click_btn1"));
    this._btn2.removeEventListener(MouseEvent.CLICK, $m(this, "click_btn2"));
  }

  _changeInput(param1: Event): void {
    if (int(this._inputText.text) == 0) {
      this._nowNum = 1;
    }
    else if (int(this._inputText.text) > this._maxNum) {
      this._nowNum = this._maxNum;
    }
    else {
      this._nowNum = int(this._inputText.text);
    }
    this.upSee();
  }

  click_btn1(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._nowNum += 1;
    this.upSee();
  }

  click_btn2(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._nowNum -= 1;
    this.upSee();
  }

  _upbtView(): void {
    this._btn1.enable = true;
    this._btn2.enable = true;
    if (this._nowNum == this._minNum) {
      this._btn2.enable = false;
    }
    else if (this._nowNum == this._maxNum) {
      this._btn1.enable = false;
    }
  }

  onFrameResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        this.dispatchEvent(new AuctionSellEvent(AuctionSellEvent.NOTSELL, this._nowNum));
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (int(this._inputText.text) >= this._maxNum) {
          this._nowNum = this._maxNum;
        }
        else if (int(this._inputText.text) == 0) {
          this._nowNum = 1;
        }
        this.dispatchEvent(new AuctionSellEvent(AuctionSellEvent.SELL, this._nowNum));
    }
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
  }

}
$class(AuctionSellLeftAler, "auctionHouse.view.AuctionSellLeftAler", {
  fields(this: AuctionSellLeftAler) {
    this._controller ??= null;
    this._alertInfo ??= null;
    this._bg ??= null;
    this._btn1 ??= null;
    this._btn2 ??= null;
    this._inputText ??= null;
    this._maxNum = 0;
    this._minNum = 1;
    this._nowNum = 1;
  },
});
