// Gerado de `store/view/shortcutBuy/ShortcutBuyFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { ShortCutBuyView } from "./ShortCutBuyView";
import { Event } from "@ddt/flash/events/Event";
import { NumberSelecter } from "../../../ddt/command/NumberSelecter";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { MessageTipManager } from "../../../ddt/manager/MessageTipManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { LeavePageManager } from "../../../ddt/manager/LeavePageManager";
import { SocketManager } from "../../../ddt/manager/SocketManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";

export class ShortcutBuyFrame extends Frame {
  declare _view: ShortCutBuyView;
  declare _panelIndex: number;
  declare _showRadioBtn: boolean;
  declare okBtn: TextButton;

  static readonly ADDFrameHeight: number = 60;
  static readonly ADD_OKBTN_Y: number = 43;

  constructor() {
    super();
  }

  show(param1: any[], param2: boolean, param3: string, param4: number): void {
    param4 |= 0;
    this.titleText = param3;
    this._showRadioBtn = param2;
    this._panelIndex = param4;
    this._view = new ShortCutBuyView(param1, param2);
    this.escEnable = true;
    this.enterEnable = true;
    this.initII();
    this.initEvents();
    this.showToLayer();
  }

  initII(): void {
    this._view.addEventListener(Event.CHANGE, $m(this, "changeHandler"));
    this._view.addEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
    this.addToContent(this._view);
    if (!this._showRadioBtn) {
      this._view.x += 5;
    }
    this.okBtn = ComponentFactory.Instance.creatComponentByStylename("store.ShortBuyFrameEnter");
    this.okBtn.text = LanguageMgr.GetTranslation("store.view.shortcutBuy.buyBtn");
    this.height = this._view.height + this._containerY + ShortcutBuyFrame.ADDFrameHeight;
    this.okBtn.y = this.height - ShortcutBuyFrame.ADD_OKBTN_Y;
    this.addChild(this.okBtn);
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this.okBtn.addEventListener(MouseEvent.CLICK, $m(this, "okFun"));
    this.addEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this.okBtn.removeEventListener(MouseEvent.CLICK, $m(this, "okFun"));
    this.removeEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
  }

  _numberClose(param1: Event): void {
    ObjectUtils.disposeObject(this);
  }

  _numberEnter(param1: Event): void {
    param1.stopImmediatePropagation();
    this.okFun(null);
  }

  changeHandler(param1: Event): void {
    this.okBtn.enable = this._view.totalGift != 0 || this._view.totalMoney != 0;
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      ObjectUtils.disposeObject(this);
    }
    else if (param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.okFun(null);
    }
  }

  okFun(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._view.currentShopItem == null) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionSellView.Choose"));
      this._view.List.shine();
      return;
    }
    if (this._view.totalMoney > PlayerManager.Instance.Self.Money) {
      LeavePageManager.showFillFrame();
      ObjectUtils.disposeObject(this);
    }
    else if (this._view.totalGift > PlayerManager.Instance.Self.Gift) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.giftLack"));
    }
    else {
      this.buyGoods();
      this._view.save();
      this.dispose();
    }
  }

  buyGoods(): void {
    var _loc1_: any[] = [];
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    var _loc4_: any[] = [];
    var _loc5_: any[] = [];
    var _loc6_: any[] = [];
    var _loc7_: number = this._view.currentShopItem.GoodsID;
    var _loc8_: number = this._view.totalNum;
    var _loc9_: number = 0;
    while (_loc9_ < _loc8_) {
      _loc1_.push(_loc7_);
      _loc2_.push(1);
      _loc3_.push("");
      _loc4_.push(false);
      _loc5_.push("");
      _loc6_.push(-1);
      _loc9_++;
    }
    SocketManager.Instance.out.sendBuyGoods(_loc1_, _loc2_, _loc3_, _loc4_, _loc5_, _loc6_, this._panelIndex);
  }

  showToLayer(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  dispose(): void {
    this.removeEvents();
    this._view.removeEventListener(Event.CHANGE, $m(this, "changeHandler"));
    this._view.dispose();
    super.dispose();
    this._view = null;
    if (this.okBtn) {
      ObjectUtils.disposeObject(this.okBtn);
    }
    this.okBtn = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShortcutBuyFrame, "store.view.shortcutBuy.ShortcutBuyFrame", {
  fields(this: ShortcutBuyFrame) {
    this._view ??= null;
    this._panelIndex ??= 0;
    this._showRadioBtn ??= false;
    this.okBtn ??= null;
  },
});
