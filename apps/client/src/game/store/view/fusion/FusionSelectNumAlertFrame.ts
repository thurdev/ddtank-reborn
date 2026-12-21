// Gerado de `store/view/fusion/FusionSelectNumAlertFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Keyboard } from "@ddt/flash/ui/Keyboard";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { FusionSelectEvent } from "./FusionSelectEvent";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseButton } from "../../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";

export class FusionSelectNumAlertFrame extends BaseAlerFrame {
  declare _alertInfo: AlertInfo;
  declare _bg: Bitmap;
  declare _btn1: BaseButton;
  declare _btn2: BaseButton;
  declare _inputText: FilterFrameText;
  declare _maxNum: number;
  declare _minNum: number;
  declare _nowNum: number;
  declare index: number;
  declare _goodsinfo: InventoryItemInfo;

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
    this._alertInfo = new AlertInfo(LanguageMgr.GetTranslation("store.fusion.autoSplit.inputNumber"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"));
    this._alertInfo.moveEnable = false;
    this.info = this._alertInfo;
    this.escEnable = true;
    this._btn1 = ComponentFactory.Instance.creat("store.SellLeftAlerBt1");
    this._btn2 = ComponentFactory.Instance.creat("store.SellLeftAlerBt2");
    this._bg = ComponentFactory.Instance.creat("asset.store.SellLeftAlerBg");
    this._inputText = ComponentFactory.Instance.creat("store.SellLeftAlerInputText");
    this._inputText.restrict = "0-9";
    this.addToContent(this._bg);
    this.addToContent(this._btn1);
    this.addToContent(this._btn2);
    this.addToContent(this._inputText);
  }

  show(param1: number = 5, param2: number = 1): void {
    param1 |= 0; param2 |= 0;
    this._maxNum = param1;
    this._minNum = param2;
    this._nowNum = this._maxNum;
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  upSee(): void {
    this._inputText.text = this._nowNum.toString();
    this._upbtView();
  }

  removeView(): void {
    if (this._alertInfo) {
      this._alertInfo = null;
    }
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    this._bg = null;
    if (this._btn1) {
      ObjectUtils.disposeObject(this._btn1);
    }
    this._btn1 = null;
    if (this._btn2) {
      ObjectUtils.disposeObject(this._btn2);
    }
    this._btn2 = null;
    if (this._inputText) {
      ObjectUtils.disposeObject(this._inputText);
    }
    this._inputText = null;
  }

  setEvent(): void {
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    this._inputText.addEventListener(Event.CHANGE, $m(this, "_changeInput"));
    this._inputText.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__enterHanlder"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    this._btn1.addEventListener(MouseEvent.CLICK, $m(this, "click_btn1"));
    this._btn2.addEventListener(MouseEvent.CLICK, $m(this, "click_btn2"));
  }

  removeEvent(): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__addToStageHandler"));
    if (this._inputText) {
      this._inputText.removeEventListener(Event.CHANGE, $m(this, "_changeInput"));
    }
    if (this._inputText) {
      this._inputText.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__enterHanlder"));
    }
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "onFrameResponse"));
    if (this._btn1) {
      this._btn1.removeEventListener(MouseEvent.CLICK, $m(this, "click_btn1"));
    }
    if (this._btn2) {
      this._btn2.removeEventListener(MouseEvent.CLICK, $m(this, "click_btn2"));
    }
  }

  __addToStageHandler(param1: Event): void {
    this._inputText.appendText(this._nowNum.toString());
    this._inputText.setFocus();
    this._upbtView();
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

  __enterHanlder(param1: KeyboardEvent): void {
    param1.stopImmediatePropagation();
    if (param1.keyCode == Keyboard.ENTER) {
      this.__confirm();
    }
    if (param1.keyCode == Keyboard.ESCAPE) {
      SoundManager.instance.play("008");
      this.dispose();
    }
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
    var _loc2_: FusionSelectEvent = null;
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
        _loc2_ = new FusionSelectEvent(FusionSelectEvent.NOTSELL, this._nowNum);
        _loc2_.info = this.goodsinfo;
        _loc2_.index = this.index;
        this.dispatchEvent(_loc2_);
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.__confirm();
    }
  }

  __confirm(): void {
    var _loc1_: FusionSelectEvent = null;
    if (int(this._inputText.text) >= this._maxNum) {
      this._nowNum = this._maxNum;
    }
    else if (int(this._inputText.text) == 0) {
      this._nowNum = 1;
    }
    _loc1_ = new FusionSelectEvent(FusionSelectEvent.SELL, this._nowNum);
    _loc1_.info = this.goodsinfo;
    _loc1_.index = this.index;
    this.dispatchEvent(_loc1_);
  }

  get goodsinfo(): InventoryItemInfo {
    return this._goodsinfo;
  }

  set goodsinfo(param1: InventoryItemInfo) {
    this._goodsinfo = param1;
  }

  dispose(): void {
    super.dispose();
    this.removeEvent();
    this.removeView();
  }

}
$class(FusionSelectNumAlertFrame, "store.view.fusion.FusionSelectNumAlertFrame", {
  fields(this: FusionSelectNumAlertFrame) {
    this._alertInfo ??= null;
    this._bg ??= null;
    this._btn1 ??= null;
    this._btn2 ??= null;
    this._inputText ??= null;
    this._maxNum = 0;
    this._minNum = 1;
    this._nowNum = 1;
    this.index ??= 0;
    this._goodsinfo ??= null;
  },
  describe: "v:index:int;a:goodsinfo:ddt.data.goods::InventoryItemInfo:readwrite",
});
