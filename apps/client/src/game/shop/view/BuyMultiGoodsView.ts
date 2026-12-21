// Gerado de `shop/view/BuyMultiGoodsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ShopBuyManager } from "../manager/ShopBuyManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ShopCartItem } from "./ShopCartItem";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { EquipType } from "../../ddt/data/EquipType";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import type { Frame } from "../../com/pickgliss/ui/controls/Frame";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Event } from "@ddt/flash/events/Event";

export class BuyMultiGoodsView extends Sprite {
  declare _bg: Scale9CornerImage;
  declare _commodityNumberText: FilterFrameText;
  declare _commodityPricesText1: FilterFrameText;
  declare _commodityPricesText2: FilterFrameText;
  declare _commodityPricesText3: FilterFrameText;
  declare _purchaseConfirmationBtn: BaseButton;
  declare _buyArray: ShopCarItemInfo[];
  declare _cartList: VBox;
  declare _cartScroll: ScrollPanel;
  declare _frame: Frame;
  declare _innerBg1: Bitmap;
  declare _innerBg: Bitmap;
  declare _extraTextButton: BaseButton;
  declare dressing: boolean;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvents();
  }

  initView(): void {
    this._frame = ComponentFactory.Instance.creatComponentByStylename("shop.CheckOutViewFrame");
    this._frame.titleText = LanguageMgr.GetTranslation("shop.Shop.car");
    this.addChild(this._frame);
    this._cartList = new VBox();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("shop.CheckOutViewBg");
    this._purchaseConfirmationBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PurchaseConfirmation");
    this._cartScroll = ComponentFactory.Instance.creatComponentByStylename("shop.CheckOutViewItemList");
    this._extraTextButton = ComponentFactory.Instance.creatComponentByStylename("shop.PurchaseConfirmation");
    this._cartScroll.setView(this._cartList);
    this._cartScroll.vScrollProxy = ScrollPanel.ON;
    this._cartList.spacing = 5;
    this._cartList.strictSize = 80;
    this._cartList.isReverAdd = true;
    this._frame.addToContent(this._bg);
    this._innerBg1 = ComponentFactory.Instance.creatBitmap("asset.shop.CheckOutViewBg1");
    this._frame.addToContent(this._innerBg1);
    this._commodityNumberText = ComponentFactory.Instance.creatComponentByStylename("shop.CommodityNumberText");
    this._frame.addToContent(this._commodityNumberText);
    this._innerBg = ComponentFactory.Instance.creatBitmap("asset.shop.CheckOutViewBg");
    this._commodityPricesText1 = ComponentFactory.Instance.creatComponentByStylename("shop.CommodityPricesText1");
    this._commodityPricesText2 = ComponentFactory.Instance.creatComponentByStylename("shop.CommodityPricesText2");
    this._commodityPricesText3 = ComponentFactory.Instance.creatComponentByStylename("shop.CommodityPricesText3");
    this._frame.addToContent(this._innerBg);
    this._frame.addToContent(this._commodityPricesText1);
    this._frame.addToContent(this._commodityPricesText2);
    this._frame.addToContent(this._commodityPricesText3);
    this._frame.addToContent(this._cartScroll);
    this._frame.addToContent(this._purchaseConfirmationBtn);
  }

  show(): void {
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND, true);
  }

  updateTxt(): void {
    var _loc1_: any[] = ShopBuyManager.calcPrices(this._buyArray);
    this._commodityNumberText.text = String(this._buyArray.length);
    this._commodityPricesText1.text = String(_loc1_[1]);
    this._commodityPricesText2.text = String(_loc1_[2]);
    this._commodityPricesText3.text = String(_loc1_[3]);
  }

  initEvents(): void {
    this._purchaseConfirmationBtn.addEventListener(MouseEvent.CLICK, $m(this, "__buyAvatar"));
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  removeEvents(): void {
    this._purchaseConfirmationBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__buyAvatar"));
    this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onResponse"));
  }

  __onResponse(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.playButtonSound();
        this.dispose();
    }
    SoundManager.instance.playButtonSound();
    this.dispose();
  }

  __buyAvatar(param1: MouseEvent): void {
    var _loc3_: ShopCarItemInfo = null;
    var _loc4_: any[] = null;
    var _loc14_: ShopCartItem = null;
    var _loc15_: ShopCarItemInfo = null;
    var _loc16_: ShopCarItemInfo = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: any[] = [];
    for (_loc3_ of $each(this._buyArray)) {
      _loc2_.push(_loc3_);
    }
    _loc4_ = ShopManager.Instance.buyIt(_loc2_);
    if (_loc4_.length == 0) {
      for (_loc15_ of $each(this._buyArray)) {
        if (_loc15_.getCurrentPrice().moneyValue > 0) {
          LeavePageManager.showFillFrame();
          return;
        }
      }
    }
    else if (_loc4_.length < this._buyArray.length) {}
    var _loc5_: any[] = new Array();
    var _loc6_: any[] = new Array();
    var _loc7_: any[] = new Array();
    var _loc8_: any[] = new Array();
    var _loc9_: any[] = new Array();
    var _loc10_: any[] = [];
    var _loc11_: number = 0;
    while (_loc11_ < this._buyArray.length) {
      _loc16_ = this._buyArray[_loc11_];
      _loc5_.push(_loc16_.GoodsID);
      _loc6_.push(_loc16_.currentBuyType);
      _loc7_.push(_loc16_.Color);
      _loc9_.push(_loc16_.place);
      if (_loc16_.CategoryID == EquipType.FACE) {
        _loc10_.push(_loc16_.skin);
      }
      else {
        _loc10_.push("");
      }
      _loc8_.push(this.dressing);
      _loc11_++;
    }
    SocketManager.Instance.out.sendBuyGoods(_loc5_, _loc6_, _loc7_, _loc9_, _loc8_, _loc10_);
    var _loc12_: any[] = [];
    var _loc13_: number = 0;
    while (_loc13_ < this._cartList.numChildren) {
      _loc12_.push(this._cartList.getChildAt(_loc13_));
      _loc13_++;
    }
    for (_loc14_ of $each(_loc12_)) {
      if (_loc4_.indexOf(_loc14_.shopItemInfo) > -1) {
        _loc14_.removeEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
        _loc14_.removeEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__conditionChange"));
        this._cartList.removeChild(_loc14_);
        _loc14_.dispose();
        this._buyArray.splice(this._buyArray.indexOf(_loc14_.shopItemInfo), 1);
      }
    }
    if (this._cartList.numChildren == 0) {
      this.dispose();
    }
    else {
      this.updateTxt();
    }
  }

  setGoods(param1: ShopCarItemInfo[]): void {
    var _loc2_: ShopCarItemInfo = null;
    var _loc3_: ShopCartItem = null;
    var _loc4_: ShopCartItem = null;
    while (this._cartList.numChildren > 0) {
      _loc3_ = $as(this._cartList.getChildAt(this._cartList.numChildren - 1), ShopCartItem);
      _loc3_.removeEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
      _loc3_.removeEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__conditionChange"));
      this._cartList.removeChild(_loc3_);
      _loc3_.dispose();
    }
    this._buyArray = param1;
    for (_loc2_ of $each(this._buyArray)) {
      _loc4_ = new ShopCartItem();
      _loc4_.shopItemInfo = _loc2_;
      _loc4_.setColor(_loc2_.Color);
      this._cartList.addChild(_loc4_);
      _loc4_.addEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
      _loc4_.addEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__conditionChange"));
    }
    this._cartScroll.invalidateViewport();
    this.updateTxt();
  }

  __conditionChange(param1: Event): void {
    this.updateTxt();
  }

  __deleteItem(param1: Event): void {
    var _loc2_: ShopCartItem = $as(param1.currentTarget, ShopCartItem);
    var _loc3_: ShopCarItemInfo = _loc2_.shopItemInfo;
    _loc2_.removeEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
    _loc2_.removeEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__conditionChange"));
    this._cartList.removeChild(_loc2_);
    var _loc4_: number = this._buyArray.indexOf(_loc3_);
    this._buyArray.splice(_loc4_, 1);
    this.updateTxt();
    this._cartScroll.invalidateViewport();
    if (this._buyArray.length < 1) {
      this.dispose();
    }
  }

  dispose(): void {
    var _loc1_: ShopCartItem = null;
    this.removeEvents();
    while (this._cartList.numChildren > 0) {
      _loc1_ = $as(this._cartList.getChildAt(this._cartList.numChildren - 1), ShopCartItem);
      _loc1_.removeEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
      _loc1_.removeEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__conditionChange"));
      this._cartList.removeChild(_loc1_);
      _loc1_.dispose();
    }
    ObjectUtils.disposeObject(this._bg);
    this._bg = null;
    ObjectUtils.disposeObject(this._commodityNumberText);
    this._commodityNumberText = null;
    ObjectUtils.disposeObject(this._commodityPricesText1);
    this._commodityPricesText1 = null;
    ObjectUtils.disposeObject(this._commodityPricesText2);
    this._commodityPricesText2 = null;
    ObjectUtils.disposeObject(this._commodityPricesText3);
    this._commodityPricesText3 = null;
    ObjectUtils.disposeObject(this._purchaseConfirmationBtn);
    this._purchaseConfirmationBtn = null;
    this._buyArray = null;
    ObjectUtils.disposeObject(this._cartList);
    this._cartList = null;
    ObjectUtils.disposeObject(this._cartScroll);
    this._cartScroll = null;
    ObjectUtils.disposeObject(this._frame);
    this._frame = null;
    ObjectUtils.disposeObject(this._bg);
    this._innerBg1 = null;
    ObjectUtils.disposeObject(this._innerBg1);
    this._innerBg = null;
    ObjectUtils.disposeObject(this._extraTextButton);
    this._extraTextButton = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BuyMultiGoodsView, "shop.view.BuyMultiGoodsView", {
  implements: [Disposeable],
  fields(this: BuyMultiGoodsView) {
    this._bg ??= null;
    this._commodityNumberText ??= null;
    this._commodityPricesText1 ??= null;
    this._commodityPricesText2 ??= null;
    this._commodityPricesText3 ??= null;
    this._purchaseConfirmationBtn ??= null;
    this._buyArray ??= null;
    this._cartList ??= null;
    this._cartScroll ??= null;
    this._frame ??= null;
    this._innerBg1 ??= null;
    this._innerBg ??= null;
    this._extraTextButton ??= null;
    this.dressing = false;
  },
  describe: "v:dressing:Boolean",
});
