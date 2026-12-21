// Gerado de `store/view/shortcutBuy/ShortCutBuyView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { NumberSelecter } from "../../../ddt/command/NumberSelecter";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { SharedManager } from "../../../ddt/manager/SharedManager";
import { PlayerManager } from "../../../ddt/manager/PlayerManager";
import { ShopManager } from "../../../ddt/manager/ShopManager";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../../ddt/manager/SoundManager";
import { LanguageMgr } from "../../../ddt/manager/LanguageMgr";
import { ItemPrice } from "../../../ddt/data/goods/ItemPrice";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { ShortcutBuyList } from "./ShortcutBuyList";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { MutipleImage } from "../../../com/pickgliss/ui/image/MutipleImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopItemInfo } from "../../../ddt/data/goods/ShopItemInfo";

export class ShortCutBuyView extends Sprite {
  declare _templateItemIDList: any[];
  declare _moneySelectBtn: SelectedCheckButton;
  declare _giftSelectBtn: SelectedCheckButton;
  declare _btnGroup: SelectedButtonGroup;
  declare _list: ShortcutBuyList;
  declare _num: NumberSelecter;
  declare priceStr: string;
  declare totalText: FilterFrameText;
  declare bg: MutipleImage;
  declare _showRadioBtn: boolean;
  declare _memoryItemID: number;
  declare _firstShow: boolean;

  static readonly ADD_NUMBER_Y: number = 40;
  static readonly ADD_TOTALTEXT_Y: number = 20;

  constructor(param1: any[], param2: boolean) {
    super();
    $init(this);
    this._templateItemIDList = param1;
    this._showRadioBtn = param2;
    this.init();
    this.initEvents();
  }

  init(): void {
    var _loc2_: Bitmap = null;
    _loc2_ = null;
    this.bg = ComponentFactory.Instance.creatComponentByStylename("store.ShortCutViewBG");
    this.addChild(this.bg);
    this._moneySelectBtn = ComponentFactory.Instance.creatComponentByStylename("store.MoneySelectBtn");
    this.addChild(this._moneySelectBtn);
    this._giftSelectBtn = ComponentFactory.Instance.creatComponentByStylename("store.GiftSelectBtn");
    this.addChild(this._giftSelectBtn);
    this._btnGroup = new SelectedButtonGroup();
    this._btnGroup.addSelectItem(this._moneySelectBtn);
    this._btnGroup.addSelectItem(this._giftSelectBtn);
    this._btnGroup.selectIndex = 0;
    this.bg.visible = this._moneySelectBtn.visible = this._giftSelectBtn.visible = this._showRadioBtn;
    this._list = ComponentFactory.Instance.creatCustomObject("store.ShortcutBuyList");
    this._list.setup(this._templateItemIDList);
    this._memoryItemID = int(SharedManager.Instance.StoreBuyInfo[PlayerManager.Instance.Self.ID.toString()]);
    var _loc1_: ShopItemInfo = ShopManager.Instance.getShopItemByGoodsID(this._memoryItemID);
    if (_loc1_ && this._templateItemIDList.indexOf(_loc1_.TemplateID) > -1) {
      this._list.selectedItemID = _loc1_.TemplateID;
    }
    else {
      this._list.selectedItemID = int(this._templateItemIDList[0]);
    }
    if (_loc1_ && _loc1_.getItemPrice(1).IsGiftType && this._templateItemIDList.indexOf(_loc1_.TemplateID) > -1) {
      this._btnGroup.selectIndex = 1;
    }
    this.addChild(this._list);
    this._num = ComponentFactory.Instance.creatCustomObject("store.shortNumber");
    this._num.y = this._list.y + this._list.height + ShortCutBuyView.ADD_NUMBER_Y;
    this.addChild(this._num);
    _loc2_ = ComponentFactory.Instance.creatBitmap("asset.store.shortCutPayTip");
    this.addChild(_loc2_);
    this.totalText = ComponentFactory.Instance.creatComponentByStylename("store.totalText");
    this.totalText.y = this._num.y + this._num.height + ShortCutBuyView.ADD_TOTALTEXT_Y;
    _loc2_.y = this.totalText.y + 3;
    this.addChild(this.totalText);
    this.updateCost();
  }

  initEvents(): void {
    this._list.addEventListener(Event.SELECT, $m(this, "selectHandler"));
    this._moneySelectBtn.addEventListener(Event.SELECT, $m(this, "selectHandler"));
    this._moneySelectBtn.addEventListener(MouseEvent.CLICK, $m(this, "clickHandlerDian"));
    this._giftSelectBtn.addEventListener(Event.SELECT, $m(this, "selectHandler"));
    this._giftSelectBtn.addEventListener(MouseEvent.CLICK, $m(this, "clickHandlerLi"));
    this._num.addEventListener(Event.CHANGE, $m(this, "selectHandler"));
    this._num.addEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
  }

  removeEvents(): void {
    this._list.removeEventListener(Event.SELECT, $m(this, "selectHandler"));
    this._moneySelectBtn.removeEventListener(Event.SELECT, $m(this, "selectHandler"));
    this._moneySelectBtn.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandlerDian"));
    this._giftSelectBtn.removeEventListener(Event.SELECT, $m(this, "selectHandler"));
    this._giftSelectBtn.removeEventListener(MouseEvent.CLICK, $m(this, "clickHandlerLi"));
    this._num.removeEventListener(Event.CHANGE, $m(this, "selectHandler"));
    this._num.removeEventListener(NumberSelecter.NUMBER_CLOSE, $m(this, "_numberClose"));
  }

  _numberClose(param1: Event): void {
    this.dispatchEvent(param1);
  }

  clickHandlerDian(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.priceStr = "0" + LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.stipple");
    this._firstShow = false;
    this.updateCost();
  }

  clickHandlerLi(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.priceStr = "0" + LanguageMgr.GetTranslation("tank.gameover.takecard.gifttoken");
    this._firstShow = false;
    this.updateCost();
  }

  selectHandler(param1: Event): void {
    param1.stopImmediatePropagation();
    this.updateCost();
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  updateCost(): void {
    if (this._firstShow) {
      this.priceStr = "0" + LanguageMgr.GetTranslation("tank.auctionHouse.view.AuctionBrowseView.stipple");
    }
    if (this.currentShopItem != null) {
      this.priceStr = this.totalPrice.toString();
    }
    this.totalText.text = this.priceStr;
  }

  get List(): ShortcutBuyList {
    return this._list;
  }

  get currentShopItem(): ShopItemInfo {
    var _loc1_: ShopItemInfo = null;
    if (this._moneySelectBtn.selected) {
      _loc1_ = ShopManager.Instance.getMoneyShopItemByTemplateID(this._list.selectedItemID);
    }
    else {
      _loc1_ = ShopManager.Instance.getGiftShopItemByTemplateID(this._list.selectedItemID);
    }
    return _loc1_;
  }

  get currentNum(): number {
    return this._num.number;
  }

  get totalPrice(): ItemPrice {
    var _loc1_: ItemPrice = new ItemPrice(null, null, null);
    if (this.currentShopItem) {
      _loc1_ = this.currentShopItem.getItemPrice(1).multiply(this._num.number);
    }
    return _loc1_;
  }

  get totalMoney(): number {
    return this.totalPrice.moneyValue;
  }

  get totalGift(): number {
    return this.totalPrice.giftValue;
  }

  get totalNum(): number {
    return this._num.number;
  }

  save(): void {
    $dset(SharedManager.Instance.StoreBuyInfo, PlayerManager.Instance.Self.ID, this.currentShopItem.GoodsID);
    SharedManager.Instance.save();
  }

  dispose(): void {
    this.removeEvents();
    if (this._moneySelectBtn) {
      ObjectUtils.disposeObject(this._moneySelectBtn);
    }
    this._moneySelectBtn = null;
    if (this._giftSelectBtn) {
      ObjectUtils.disposeObject(this._giftSelectBtn);
    }
    this._giftSelectBtn = null;
    if (this._btnGroup) {
      ObjectUtils.disposeObject(this._btnGroup);
    }
    this._btnGroup = null;
    if (this._list) {
      ObjectUtils.disposeObject(this._list);
    }
    this._list = null;
    if (this._num) {
      ObjectUtils.disposeObject(this._num);
    }
    this._num = null;
    if (this.totalText) {
      ObjectUtils.disposeObject(this.totalText);
    }
    this.totalText = null;
    if (this.bg) {
      ObjectUtils.disposeObject(this.bg);
    }
    this.bg = null;
    this._templateItemIDList = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShortCutBuyView, "store.view.shortcutBuy.ShortCutBuyView", {
  implements: [Disposeable],
  fields(this: ShortCutBuyView) {
    this._templateItemIDList ??= null;
    this._moneySelectBtn ??= null;
    this._giftSelectBtn ??= null;
    this._btnGroup ??= null;
    this._list ??= null;
    this._num ??= null;
    this.priceStr ??= null;
    this.totalText ??= null;
    this.bg ??= null;
    this._showRadioBtn = true;
    this._memoryItemID ??= 0;
    this._firstShow = true;
  },
  describe: "a:List:store.view.shortcutBuy::ShortcutBuyList:readonly;a:currentShopItem:ddt.data.goods::ShopItemInfo:readonly;a:currentNum:int:readonly;a:totalPrice:ddt.data.goods::ItemPrice:readonly;a:totalMoney:int:readonly;a:totalGift:int:readonly;a:totalNum:int:readonly",
});
