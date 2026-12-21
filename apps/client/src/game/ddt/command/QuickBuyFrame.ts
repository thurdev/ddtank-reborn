// Gerado de `ddt/command/QuickBuyFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../com/pickgliss/ui/controls/Frame";
import { QuickBuyFrameView } from "./QuickBuyFrameView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../manager/LanguageMgr";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { NumberSelecter } from "./NumberSelecter";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ShopManager } from "../manager/ShopManager";
import { SoundManager } from "../manager/SoundManager";
import { MessageTipManager } from "../manager/MessageTipManager";
import { PlayerManager } from "../manager/PlayerManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { SharedManager } from "../manager/SharedManager";
import { EquipType } from "../data/EquipType";
import { SocketManager } from "../manager/SocketManager";
import { ShortcutBuyEvent } from "../events/ShortcutBuyEvent";
import { LeavePageManager } from "../manager/LeavePageManager";
import type { ShopItemInfo } from "../data/goods/ShopItemInfo";
import type { TextButton } from "../../com/pickgliss/ui/controls/TextButton";
import type { Event } from "@ddt/flash/events/Event";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class QuickBuyFrame extends Frame {
  declare canDispose: boolean;
  declare _view: QuickBuyFrameView;
  declare _shopItemInfo: ShopItemInfo;
  declare _submitButton: TextButton;
  declare _unitPrice: number;
  declare _buyFrom: number;
  declare _recordLastBuyCount: boolean;

  constructor() {
    super();
    this.canDispose = true;
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._view = new QuickBuyFrameView();
    this.addToContent(this._view);
    this._submitButton = ComponentFactory.Instance.creatComponentByStylename("core.quickEnter");
    this._submitButton.text = LanguageMgr.GetTranslation("store.view.shortcutBuy.buyBtn");
    this._view.addChild(this._submitButton);
    this.escEnable = true;
    this.enterEnable = true;
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._submitButton.addEventListener(MouseEvent.CLICK, $m(this, "doPay"));
    this._view.addEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
    this.addEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
  }

  removeEvnets(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    if (this._submitButton) {
      this._submitButton.removeEventListener(MouseEvent.CLICK, $m(this, "doPay"));
    }
    if (this._view) {
      this._view.removeEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
    }
    this.removeEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
  }

  _numberClose(param1: Event): void {
    this.cancelMoney();
    ObjectUtils.disposeObject(this);
  }

  _numberEnter(param1: Event): void {
    param1.stopImmediatePropagation();
    this.doPay(null);
  }

  setTitleText(param1: string): void {
    this.titleText = param1;
  }

  set itemID(param1: number) {
    param1 |= 0;
    this._view.ItemID = param1;
    this._shopItemInfo = ShopManager.Instance.getMoneyShopItemByTemplateID(this._view._itemID);
    this.perPrice();
  }

  set stoneNumber(param1: number) {
    param1 |= 0;
    this._view.stoneNumber = param1;
  }

  set maxLimit(param1: number) {
    param1 |= 0;
    this._view.maxLimit = param1;
  }

  perPrice(): void {
    this._unitPrice = ShopManager.Instance.getMoneyShopItemByTemplateID(this._view.ItemID).getItemPrice(1).moneyValue;
  }

  doPay(param1: Event): void {
    var _loc2_: BaseAlerFrame = null;
    var _loc3_: any[] = null;
    var _loc4_: any[] = null;
    var _loc5_: any[] = null;
    var _loc6_: any[] = null;
    var _loc7_: any[] = null;
    var _loc8_: any[] = null;
    var _loc9_: number = 0;
    SoundManager.instance.play("008");
    if (!this._shopItemInfo.isValid) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.caddy.quickDate"));
    }
    if (this._view.type == 0 || this._view.type == 3) {
      if (PlayerManager.Instance.Self.Money < this._view.stoneNumber * this._unitPrice) {
        _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
        _loc2_.moveEnable = false;
        _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
        this.dispose();
        return;
      }
    }
    else if (this._view.type == 1) {
      if (!this._view.isBand && PlayerManager.Instance.Self.hardCurrency < this._view.stoneNumber * this._unitPrice) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.lackCoin"));
        return;
      }
    }
    else if (this._view.type == 2) {
      if (!this._view.isBand && PlayerManager.Instance.Self.Offer < this._view.stoneNumber * this._unitPrice) {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("ConsortiaShopItem.gongXunbuzu"));
        return;
      }
    }
    if (this._recordLastBuyCount) {
      SharedManager.Instance.lastBuyCount = this._view.stoneNumber;
    }
    if (this._view.ItemID == EquipType.GOLD_BOX) {
      SocketManager.Instance.out.sendQuickBuyGoldBox(this._view.stoneNumber);
    }
    else {
      _loc3_ = [];
      _loc4_ = [];
      _loc5_ = [];
      _loc6_ = [];
      _loc7_ = [];
      _loc8_ = [];
      _loc9_ = 0;
      while (_loc9_ < this._view.stoneNumber) {
        _loc3_.push(this._shopItemInfo.GoodsID);
        _loc4_.push(1);
        _loc5_.push("");
        _loc6_.push(false);
        _loc7_.push("");
        _loc8_.push(-1);
        _loc9_++;
      }
      SocketManager.Instance.out.sendBuyGoods(_loc3_, _loc4_, _loc5_, _loc8_, _loc6_, _loc7_, this._buyFrom);
    }
    this.dispatchEvent(new ShortcutBuyEvent(this._view._itemID, this._view.stoneNumber));
    this.dispose();
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      this.cancelMoney();
      ObjectUtils.disposeObject(this);
    }
    else if (param1.responseCode == FrameEvent.ENTER_CLICK) {
      this.doPay(null);
    }
  }

  _responseI(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.doMoney();
    }
    else {
      this.cancelMoney();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  doMoney(): void {
    LeavePageManager.leaveToFillPath();
    this.dispatchEvent(new ShortcutBuyEvent(0, 0, false, false, ShortcutBuyEvent.SHORTCUT_BUY_MONEY_OK));
  }

  cancelMoney(): void {
    this.dispatchEvent(new ShortcutBuyEvent(0, 0, false, false, ShortcutBuyEvent.SHORTCUT_BUY_MONEY_CANCEL));
  }

  set buyFrom(param1: number) {
    param1 |= 0;
    this._buyFrom = param1;
  }

  get buyFrom(): number {
    return this._buyFrom;
  }

  set recordLastBuyCount(param1: boolean) {
    this._recordLastBuyCount = param1;
    if (this._recordLastBuyCount) {
      this._view.stoneNumber = SharedManager.Instance.lastBuyCount;
    }
  }

  setItemID(param1: number, param2: number, param3: number = 1): void {
    param1 |= 0; param2 |= 0; param3 |= 0;
    this._view.setItemID(param1, param2, param3);
    this._shopItemInfo = ShopManager.Instance.getShopItemByTemplateID(this._view._itemID, param2);
    if (param2 == 1) {
      this._unitPrice = this._shopItemInfo.getItemPrice(1).hardCurrencyValue;
    }
    else if (param2 == 2) {
      this._unitPrice = this._shopItemInfo.getItemPrice(1).gesteValue;
    }
    else if (param2 == 3) {
      this._unitPrice = this._shopItemInfo.getItemPrice(param3).moneyValue;
    }
  }

  dispose(): void {
    this._recordLastBuyCount = false;
    this.canDispose = false;
    super.dispose();
    this.removeEvnets();
    this._view = null;
    this._shopItemInfo = null;
    if (this._submitButton) {
      ObjectUtils.disposeObject(this._submitButton);
    }
    this._submitButton = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(QuickBuyFrame, "ddt.command.QuickBuyFrame", {
  fields(this: QuickBuyFrame) {
    this.canDispose ??= false;
    this._view ??= null;
    this._shopItemInfo ??= null;
    this._submitButton ??= null;
    this._unitPrice ??= NaN;
    this._buyFrom ??= 0;
    this._recordLastBuyCount ??= false;
  },
  describe: "v:canDispose:Boolean;a:itemID:int:writeonly;a:stoneNumber:int:writeonly;a:maxLimit:int:writeonly;a:buyFrom:int:readwrite;a:recordLastBuyCount:Boolean:writeonly",
});
