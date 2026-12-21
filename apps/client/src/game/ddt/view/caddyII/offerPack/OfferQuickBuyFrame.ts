// Gerado de `ddt/view/caddyII/offerPack/OfferQuickBuyFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $m } from "@ddt/flash/as3";
import { BaseAlerFrame } from "../../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { OfferQuickCell } from "./OfferQuickCell";
import { NumberSelecter } from "../../../command/NumberSelecter";
import { SelectedButtonGroup } from "../../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { FrameEvent } from "../../../../com/pickgliss/events/FrameEvent";
import { Event } from "@ddt/flash/events/Event";
import { ShopManager } from "../../../manager/ShopManager";
import { ItemManager } from "../../../manager/ItemManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../../../manager/SoundManager";
import { PlayerManager } from "../../../manager/PlayerManager";
import { MessageTipManager } from "../../../manager/MessageTipManager";
import { LanguageMgr } from "../../../manager/LanguageMgr";
import { SocketManager } from "../../../manager/SocketManager";
import { LeavePageManager } from "../../../manager/LeavePageManager";
import { AlertInfo } from "../../../../com/pickgliss/ui/vo/AlertInfo";
import { LayerManager } from "../../../../com/pickgliss/ui/LayerManager";
import { EquipType } from "../../../data/EquipType";
import type { HBox } from "../../../../com/pickgliss/ui/controls/container/HBox";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";
import type { ShopItemInfo } from "../../../data/goods/ShopItemInfo";
import type { Image } from "../../../../com/pickgliss/ui/image/Image";

export class OfferQuickBuyFrame extends BaseAlerFrame {
  declare _list: HBox;
  declare _cellItems: OfferQuickCell[];
  declare _moneyTxt: FilterFrameText;
  declare _selectNumber: NumberSelecter;
  declare _itemGroup: SelectedButtonGroup;
  declare _money: number;
  declare _select: number;
  declare _selectCell: OfferQuickCell;
  declare _shopInfoList: ShopItemInfo[];
  declare _itemTempLateID: any[];

  constructor() {
    super();
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._list = ComponentFactory.Instance.creatComponentByStylename("offer.quickBox");
    var _loc1_: Image = ComponentFactory.Instance.creatComponentByStylename("offer.quickFont1");
    var _loc2_: Image = ComponentFactory.Instance.creatComponentByStylename("offer.quickFont2");
    var _loc3_: Image = ComponentFactory.Instance.creatComponentByStylename("offer.quickMoneyBG");
    this._moneyTxt = ComponentFactory.Instance.creatComponentByStylename("offer.moneyTxt");
    this._selectNumber = ComponentFactory.Instance.creatCustomObject("offer.numberSelecter", [1]);
    this._selectNumber.number = 1;
    this._itemGroup = new SelectedButtonGroup();
    this.addToContent(_loc1_);
    this.addToContent(_loc2_);
    this.addToContent(_loc3_);
    this.addToContent(this._moneyTxt);
    this.addToContent(this._selectNumber);
    this.initShopInfo();
    this.createCell();
  }

  initEvents(): void {
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._selectNumber.addEventListener(Event.CHANGE, $m(this, "_numberChange"));
    this._selectNumber.addEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
    this._selectNumber.addEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
  }

  removeEvents(): void {
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "_response"));
    this._selectNumber.removeEventListener(Event.CHANGE, $m(this, "_numberChange"));
    this._selectNumber.removeEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
    this._selectNumber.removeEventListener(NumberSelecter.NUMBER_ENTER, $m(this, "_numberEnter"));
  }

  initShopInfo(): void {
    var _loc2_: ShopItemInfo[] = null;
    var _loc3_: ShopItemInfo = null;
    this._shopInfoList = [];
    var _loc1_: number = 1;
    while (_loc1_ < 6) {
      _loc2_ = ShopManager.Instance.consortiaShopLevelTemplates(_loc1_);
      for (_loc3_ of $each(_loc2_)) {
        if (_loc3_.TemplateInfo.CategoryID == 11) {
          this._shopInfoList.push(_loc3_);
        }
      }
      _loc1_++;
    }
  }

  createCell(): void {
    var _loc2_: OfferQuickCell = null;
    this._list.beginChanges();
    var _loc1_: number = 0;
    while (_loc1_ < this._itemTempLateID.length) {
      _loc2_ = new OfferQuickCell();
      _loc2_.info = ItemManager.Instance.getTemplateById(this._itemTempLateID[_loc1_]);
      _loc2_.addEventListener(MouseEvent.CLICK, $m(this, "_itemClick"));
      this._itemGroup.addSelectItem(_loc2_);
      this._list.addChild(_loc2_);
      _loc1_++;
    }
    this._list.commitChanges();
  }

  removeListChildEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._list.numChildren) {
      this._list.getChildAt(_loc1_).removeEventListener(MouseEvent.CLICK, $m(this, "_itemClick"));
      _loc1_++;
    }
  }

  _numberChange(param1: Event): void {
    this.money = this._selectNumber.number * this._shopInfoList[this.select].getItemPrice(1).gesteValue;
  }

  _numberClose(param1: Event): void {
    ObjectUtils.disposeObject(this);
  }

  _numberEnter(param1: Event): void {
    this.buy();
    ObjectUtils.disposeObject(this);
  }

  _response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.buy();
    }
    ObjectUtils.disposeObject(this);
  }

  _itemClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._selectCell = $as(param1.currentTarget, OfferQuickCell);
    this.select = this._list.getChildIndex(this._selectCell);
    this._selectNumber.number = 1;
  }

  buy(): void {
    if (PlayerManager.Instance.Self.ConsortiaID == 0) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.offer.noConsortia"));
      return;
    }
    if (PlayerManager.Instance.Self.consortiaInfo.ShopLevel < this._shopInfoList[this.select].ShopID - 10) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.consortia.consortiashop.ConsortiaShopItem.checkMoney"));
      return;
    }
    if (PlayerManager.Instance.Self.Offer < this._shopInfoList[this.select].getItemPrice(1).gesteValue) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.offer.noOffer"));
      return;
    }
    var _loc1_: any[] = [];
    var _loc2_: any[] = [];
    var _loc3_: any[] = [];
    var _loc4_: any[] = [];
    var _loc5_: any[] = [];
    var _loc6_: any[] = [];
    var _loc7_: number = 0;
    while (_loc7_ < this._selectNumber.number) {
      _loc1_.push(this._shopInfoList[this.select].GoodsID);
      _loc2_.push(1);
      _loc3_.push("");
      _loc4_.push(false);
      _loc5_.push("");
      _loc6_.push(-1);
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

  set money(param1: number) {
    param1 |= 0;
    this._money = param1;
    this._moneyTxt.text = String(this._money);
  }

  get money(): number {
    return this._money;
  }

  set select(param1: number) {
    param1 |= 0;
    if (this._select == param1) {
      return;
    }
    this._select = param1;
    this._itemGroup.selectIndex = this._select;
    this._numberChange(null);
  }

  get select(): number {
    return this._select;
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
    this.select = param1;
  }

  dispose(): void {
    var _loc1_: OfferQuickCell = null;
    this.removeListChildEvent();
    this.removeEvents();
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._moneyTxt) {
      ObjectUtils.disposeObject(this._moneyTxt);
    }
    this._moneyTxt = null;
    if (this._selectNumber) {
      ObjectUtils.disposeObject(this._selectNumber);
    }
    this._selectNumber = null;
    if (this._selectCell) {
      ObjectUtils.disposeObject(this._selectCell);
    }
    this._selectCell = null;
    if (this._itemGroup) {
      ObjectUtils.disposeObject(this._itemGroup);
    }
    this._itemGroup = null;
    for (_loc1_ of $each(this._cellItems)) {
      ObjectUtils.disposeObject(_loc1_);
    }
    this._cellItems = null;
    this._shopInfoList = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(OfferQuickBuyFrame, "ddt.view.caddyII.offerPack.OfferQuickBuyFrame", {
  fields(this: OfferQuickBuyFrame) {
    this._list ??= null;
    this._cellItems ??= null;
    this._moneyTxt ??= null;
    this._selectNumber ??= null;
    this._itemGroup ??= null;
    this._money ??= 0;
    this._select = -1;
    this._selectCell ??= null;
    this._shopInfoList ??= null;
    this._itemTempLateID ??= null;
    this._itemTempLateID = [EquipType.OFFER_PACK_I, EquipType.OFFER_PACK_II, EquipType.OFFER_PACK_III, EquipType.OFFER_PACK_IV, EquipType.OFFER_PACK_V];
  },
  describe: "a:money:int:readwrite;a:select:int:readwrite",
});
