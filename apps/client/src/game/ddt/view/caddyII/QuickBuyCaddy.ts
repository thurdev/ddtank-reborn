// Gerado de `ddt/view/caddyII/QuickBuyCaddy.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m, int } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { QuickBuyItem } from "./bead/QuickBuyItem";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../utils/PositionUtils";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { NumberSelecter } from "../../command/NumberSelecter";
import { ShopManager } from "../../manager/ShopManager";
import { SoundManager } from "../../manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { PlayerManager } from "../../manager/PlayerManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { SocketManager } from "../../manager/SocketManager";
import { LeavePageManager } from "../../manager/LeavePageManager";
import { AlertInfo } from "../../../com/pickgliss/ui/vo/AlertInfo";
import { EquipType } from "../../data/EquipType";
import type { HBox } from "../../../com/pickgliss/ui/controls/container/HBox";
import type { ShopItemInfo } from "../../data/goods/ShopItemInfo";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { Image } from "../../../com/pickgliss/ui/image/Image";

export class QuickBuyCaddy extends BaseAlerFrame {
  declare _list: HBox;
  declare _cellItems: QuickBuyItem[];
  declare _shopItemInfoList: ShopItemInfo[];
  declare _moneyTxt: FilterFrameText;
  declare _giftTxt: FilterFrameText;
  declare _money: number;
  declare _gift: number;
  declare _clickNumber: number;
  declare _cellId: any[];
  declare _selectedItem: QuickBuyItem;

  static readonly CADDYKEY_NUMBER: number = 0;
  static readonly CADDY_NUMBER: number = 1;

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._list = ComponentFactory.Instance.creatComponentByStylename("bead.quickBox");
    PositionUtils.setPos(this._list, "caddy.QuickBuy.ListPos");
    var _loc1_: Image = ComponentFactory.Instance.creatComponentByStylename("caddy.quickFont1");
    var _loc2_: Image = ComponentFactory.Instance.creatComponentByStylename("caddy.quickFont2");
    var _loc3_: Image = ComponentFactory.Instance.creatComponentByStylename("caddy.quickFont3");
    var _loc4_: Image = ComponentFactory.Instance.creatComponentByStylename("caddy.quickMoneyBG");
    var _loc5_: Image = ComponentFactory.Instance.creatComponentByStylename("caddy.quickGiftBG");
    this._moneyTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.moneyTxt");
    this._giftTxt = ComponentFactory.Instance.creatComponentByStylename("caddy.giftTxt");
    this.addToContent(_loc1_);
    this.addToContent(_loc2_);
    this.addToContent(_loc3_);
    this.addToContent(_loc4_);
    this.addToContent(_loc5_);
    this.addToContent(this._moneyTxt);
    this.addToContent(this._giftTxt);
    this.creatCell();
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
  }

  removeEvents(): void {
    var _loc1_: QuickBuyItem = null;
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    for (_loc1_ of $each(this._cellItems)) {
      _loc1_.removeEventListener(Event.CHANGE, $m(this, "_numberChange"));
      _loc1_.removeEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      _loc1_.removeEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
      _loc1_.removeEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
    }
  }

  creatCell(): void {
    var _loc2_: QuickBuyItem = null;
    this._cellItems = [];
    this._shopItemInfoList = [];
    this._list.beginChanges();
    var _loc1_: number = 0;
    while (_loc1_ < this._cellId.length) {
      _loc2_ = new QuickBuyItem();
      _loc2_.itemID = int(this._cellId[_loc1_]);
      _loc2_.addEventListener(Event.CHANGE, $m(this, "_numberChange"));
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "__itemClick"));
      _loc2_.addEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
      _loc2_.addEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
      this._list.addChild(_loc2_);
      this._cellItems.push(_loc2_);
      _loc1_++;
    }
    this._list.commitChanges();
    this._shopItemInfoList.push(ShopManager.Instance.getMoneyShopItemByTemplateID(this._cellId[QuickBuyCaddy.CADDYKEY_NUMBER]));
    this._shopItemInfoList.push(ShopManager.Instance.getGiftShopItemByTemplateID(this._cellId[QuickBuyCaddy.CADDY_NUMBER]));
  }

  __itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: QuickBuyItem = $as(param1.currentTarget, QuickBuyItem);
    this.selectedItem = _loc2_;
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      if (this.money > 0 || this.gift > 0) {
        this.buy();
        ObjectUtils.disposeObject(this);
      }
      else {
        this._showTip();
      }
    }
    else {
      ObjectUtils.disposeObject(this);
    }
  }

  _numberChange(param1: Event): void {
    this.money = this._cellItems[QuickBuyCaddy.CADDYKEY_NUMBER].count * this._shopItemInfoList[QuickBuyCaddy.CADDYKEY_NUMBER].getItemPrice(1).moneyValue;
    this.gift = this._cellItems[QuickBuyCaddy.CADDY_NUMBER].count * this._shopItemInfoList[QuickBuyCaddy.CADDY_NUMBER].getItemPrice(1).giftValue;
    var _loc2_: QuickBuyItem = $as(param1.currentTarget, QuickBuyItem);
    this.selectedItem = _loc2_;
  }

  _numberClose(param1: Event): void {
    ObjectUtils.disposeObject(this);
  }

  _numberEnter(param1: Event): void {
    if (this.money > 0 || this.gift > 0) {
      this.buy();
      ObjectUtils.disposeObject(this);
    }
    else {
      this._showTip();
    }
  }

  buy(): void {
    var _loc8_: BaseAlerFrame = null;
    var _loc9_: number = 0;
    if (this.money > 0 && !this._shopItemInfoList[QuickBuyCaddy.CADDYKEY_NUMBER].isValid || this.gift > 0 && !this._shopItemInfoList[QuickBuyCaddy.CADDY_NUMBER].isValid) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.caddy.quickDate"));
      return;
    }
    if (PlayerManager.Instance.Self.Money < this.money) {
      _loc8_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc8_.moveEnable = false;
      _loc8_.addEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
      return;
    }
    var _loc1_: any[] = [];
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    var _loc4_: any[] = [];
    var _loc5_: any[] = [];
    var _loc6_: any[] = [];
    var _loc7_: number = 0;
    while (_loc7_ < this._cellItems.length) {
      _loc9_ = 0;
      while (_loc9_ < this._cellItems[_loc7_].count) {
        _loc1_.push(this._shopItemInfoList[_loc7_].GoodsID);
        _loc2_.push(1);
        _loc3_.push("");
        _loc4_.push(false);
        _loc5_.push("");
        _loc6_.push(-1);
        _loc9_++;
      }
      _loc7_++;
    }
    SocketManager.Instance.out.sendBuyGoods(_loc1_, _loc2_, _loc3_, _loc6_, _loc4_, _loc5_, 0);
  }

  _responseI(param1: FrameEvent): void {
    ($as(param1.currentTarget, BaseAlerFrame)).removeEventListener(FrameEvent.RESPONSE, $m(this, "_responseI"));
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
    ObjectUtils.disposeObject(param1.target);
  }

  _showTip(): void {
    MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.bead.quickNoBuy"));
  }

  set money(param1: number) {
    param1 |= 0;
    this._money = param1;
    this._moneyTxt.text = String(this._money);
  }

  get money(): number {
    return this._money;
  }

  set gift(param1: number) {
    param1 |= 0;
    this._gift = param1;
    this._giftTxt.text = String(this._gift);
  }

  get gift(): number {
    return this._gift;
  }

  set clickNumber(param1: number) {
    param1 |= 0;
    this._clickNumber = param1;
    this._cellItems[this._clickNumber].count = 1;
    this._cellItems[this._clickNumber].setFocus();
  }

  show(param1: number): void {
    param1 |= 0;
    var _loc2_: AlertInfo = new AlertInfo();
    _loc2_.title = LanguageMgr.GetTranslation("tank.view.store.matte.goldQuickBuy");
    _loc2_.data = this._list;
    _loc2_.submitLabel = LanguageMgr.GetTranslation("store.view.shortcutBuy.buyBtn");
    _loc2_.showCancel = false;
    _loc2_.moveEnable = false;
    this.info = _loc2_;
    this.addToContent(this._list);
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_TOP_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
    this.clickNumber = param1;
  }

  dispose(): void {
    var _loc1_: QuickBuyItem = null;
    this.removeEvents();
    for (_loc1_ of $each(this._cellItems)) {
      ObjectUtils.disposeObject(_loc1_);
    }
    this._cellItems = null;
    this._cellId = null;
    this._shopItemInfoList = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._moneyTxt) {
      ObjectUtils.disposeObject(this._moneyTxt);
    }
    this._moneyTxt = null;
    super.dispose();
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get selectedItem(): QuickBuyItem {
    return this._selectedItem;
  }

  set selectedItem(param1: QuickBuyItem) {
    var _loc2_: QuickBuyItem = this._selectedItem;
    this._selectedItem = param1;
    this._selectedItem.selected = true;
    if (_loc2_ && this._selectedItem != _loc2_) {
      _loc2_.selected = false;
    }
  }

}
$class(QuickBuyCaddy, "ddt.view.caddyII.QuickBuyCaddy", {
  fields(this: QuickBuyCaddy) {
    this._list ??= null;
    this._cellItems ??= null;
    this._shopItemInfoList ??= null;
    this._moneyTxt ??= null;
    this._giftTxt ??= null;
    this._money ??= 0;
    this._gift ??= 0;
    this._clickNumber ??= 0;
    this._cellId ??= null;
    this._selectedItem ??= null;
    this._cellId = [EquipType.CADDY_KEY, EquipType.CADDY];
  },
  describe: "a:money:int:readwrite;a:gift:int:readwrite;a:clickNumber:int:writeonly;a:selectedItem:ddt.view.caddyII.bead::QuickBuyItem:readwrite",
});
