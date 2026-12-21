// Gerado de `shop/view/BuySingleGoodsView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShopCartItem } from "./ShopCartItem";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { Price } from "../../ddt/data/goods/Price";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import type { Frame } from "../../com/pickgliss/ui/controls/Frame";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { NumberSelecter } from "../../com/pickgliss/ui/controls/NumberSelecter";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class BuySingleGoodsView extends Sprite {
  declare _frame: Frame;
  declare _shopCartItem: ShopCartItem;
  declare _commodityPricesText1: FilterFrameText;
  declare _commodityPricesText2: FilterFrameText;
  declare _commodityPricesText3: FilterFrameText;
  declare _purchaseConfirmationBtn: BaseButton;
  declare _numberSelecter: NumberSelecter;
  declare _goodsID: number;
  declare _commodityPricesText2Label: FilterFrameText;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.addEvent();
  }

  initView(): void {
    this._frame = ComponentFactory.Instance.creatComponentByStylename("core.shop.CheckOutViewFrame");
    this._frame.titleText = LanguageMgr.GetTranslation("store.view.shortcutBuy.buyBtn");
    var _loc1_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("core.shop.CheckOutViewBg");
    this._frame.addToContent(_loc1_);
    this._purchaseConfirmationBtn = ComponentFactory.Instance.creatComponentByStylename("core.shop.PurchaseConfirmation");
    this._frame.addToContent(this._purchaseConfirmationBtn);
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.shop.CheckOutViewBg");
    PositionUtils.setPos(_loc2_, "shop.CheckOutViewBgPos");
    this._frame.addToContent(_loc2_);
    var _loc3_: GradientText = ComponentFactory.Instance.creatComponentByStylename("vipName");
    PositionUtils.setPos(_loc3_, "shop.ShopBuyManagerTextImgPos");
    _loc3_.text = LanguageMgr.GetTranslation("shop.manager.ShopBuyManager.textImg");
    this._frame.addToContent(_loc3_);
    this._numberSelecter = ComponentFactory.Instance.creatComponentByStylename("core.shop.NumberSelecter");
    this._frame.addToContent(this._numberSelecter);
    this._commodityPricesText1 = ComponentFactory.Instance.creatComponentByStylename("core.shop.CommodityPricesText");
    this._commodityPricesText1.text = "0";
    this._commodityPricesText2Label = ComponentFactory.Instance.creatComponentByStylename("ddtshop.CommodityPricesText2Label");
    this._commodityPricesText2Label.text = LanguageMgr.GetTranslation("shop.CheckOutView.CommodityPricesText2Label");
    PositionUtils.setPos(this._commodityPricesText2Label, "ddtshop.commodityPricesText2LabelPos");
    this._frame.addToContent(this._commodityPricesText2Label);
    PositionUtils.setPos(this._commodityPricesText1, "shop.commodityPricesText1Pos");
    this._frame.addToContent(this._commodityPricesText1);
    this._commodityPricesText2 = ComponentFactory.Instance.creatComponentByStylename("core.shop.CommodityPricesText");
    this._commodityPricesText2.text = "0";
    PositionUtils.setPos(this._commodityPricesText2, "shop.commodityPricesText2Pos");
    this._frame.addToContent(this._commodityPricesText2);
    this._commodityPricesText3 = ComponentFactory.Instance.creatComponentByStylename("core.shop.CommodityPricesText");
    this._commodityPricesText3.text = "0";
    PositionUtils.setPos(this._commodityPricesText3, "shop.commodityPricesText3Pos");
    this._frame.addToContent(this._commodityPricesText3);
    this.addChild(this._frame);
  }

  set goodsID(param1: number) {
    param1 |= 0;
    if (this._shopCartItem) {
      this._shopCartItem.removeEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__shopCartItemChange"));
      this._shopCartItem.dispose();
    }
    this._goodsID = param1;
    var _loc2_: ShopItemInfo = ShopManager.Instance.getShopItemByGoodsID(this._goodsID);
    if (!_loc2_) {
      _loc2_ = ShopManager.Instance.getGoodsByTemplateID(this._goodsID);
    }
    var _loc3_: ShopCarItemInfo = new ShopCarItemInfo(_loc2_.GoodsID, _loc2_.TemplateID);
    ObjectUtils.copyProperties(_loc3_, _loc2_);
    this._shopCartItem = new ShopCartItem();
    PositionUtils.setPos(this._shopCartItem, "shop.shopCartItemPos");
    this._shopCartItem.closeBtn.visible = false;
    this._shopCartItem.shopItemInfo = _loc3_;
    this._shopCartItem.setColor(_loc3_.Color);
    this._frame.addToContent(this._shopCartItem);
    this._shopCartItem.addEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__shopCartItemChange"));
    this.updateCommodityPrices();
  }

  addEvent(): void {
    this._purchaseConfirmationBtn.addEventListener(MouseEvent.CLICK, $m(this, "__purchaseConfirmationBtnClick"));
    this._numberSelecter.addEventListener(Event.CHANGE, $m(this, "__numberSelecterChange"));
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.BUY_GOODS, $m(this, "onBuyedGoods"));
  }

  removeEvent(): void {
    if (this._purchaseConfirmationBtn) {
      this._purchaseConfirmationBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__purchaseConfirmationBtnClick"));
    }
    if (this._numberSelecter) {
      this._numberSelecter.removeEventListener(Event.CHANGE, $m(this, "__numberSelecterChange"));
    }
    if (this._shopCartItem) {
      this._shopCartItem.removeEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__shopCartItemChange"));
    }
    if (this._frame) {
      this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    }
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.BUY_GOODS, $m(this, "onBuyedGoods"));
  }

  updateCommodityPrices(): void {
    if (this._shopCartItem.shopItemInfo.getCurrentPrice().PriceType == Price.HARD_CURRENCY) {
      this._commodityPricesText1.text = (this._shopCartItem.shopItemInfo.getCurrentPrice().moneyValue * this._numberSelecter.currentValue).toString();
      this._commodityPricesText2.text = (this._shopCartItem.shopItemInfo.getCurrentPrice().hardCurrencyValue * this._numberSelecter.currentValue).toString();
      this._commodityPricesText2Label.text = Price.HARD_CURRENCY_TO_STRING;
    }
    else {
      this._commodityPricesText1.text = (this._shopCartItem.shopItemInfo.getCurrentPrice().moneyValue * this._numberSelecter.currentValue).toString();
      this._commodityPricesText2.text = (this._shopCartItem.shopItemInfo.getCurrentPrice().giftValue * this._numberSelecter.currentValue).toString();
      this._commodityPricesText3.text = (this._shopCartItem.shopItemInfo.getCurrentPrice().medalValue * this._numberSelecter.currentValue).toString();
    }
  }

  __purchaseConfirmationBtnClick(param1: MouseEvent): void {
    var _loc9_: ShopCarItemInfo = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    var _loc2_: number = this._shopCartItem.shopItemInfo.getCurrentPrice().moneyValue;
    if (PlayerManager.Instance.Self.Money < _loc2_ && _loc2_ != 0) {
      LeavePageManager.showFillFrame();
      return;
    }
    this._purchaseConfirmationBtn.enable = false;
    var _loc3_: any[] = new Array();
    var _loc4_: any[] = new Array();
    var _loc5_: any[] = new Array();
    var _loc6_: any[] = new Array();
    var _loc7_: any[] = new Array();
    var _loc8_: number = 0;
    while (_loc8_ < this._numberSelecter.currentValue) {
      _loc9_ = this._shopCartItem.shopItemInfo;
      _loc3_.push(_loc9_.GoodsID);
      _loc4_.push(_loc9_.currentBuyType);
      _loc5_.push("");
      _loc6_.push("");
      _loc7_.push("");
      _loc8_++;
    }
    SocketManager.Instance.out.sendBuyGoods(_loc3_, _loc4_, _loc5_, _loc7_, _loc6_);
  }

  onBuyedGoods(param1: CrazyTankSocketEvent): void {
    this._purchaseConfirmationBtn.enable = true;
    param1.pkg.position = uint(SocketManager.PACKAGE_CONTENT_START_INDEX);
    var _loc2_: number = param1.pkg.readInt();
    if (_loc2_ != 0) {
      this.dispose();
    }
  }

  __numberSelecterChange(param1: Event): void {
    SoundManager.instance.play("008");
    this.updateCommodityPrices();
  }

  __shopCartItemChange(param1: Event): void {
    this.updateCommodityPrices();
  }

  __framePesponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.dispose();
    }
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeObject(this._frame);
    this._frame = null;
    ObjectUtils.disposeObject(this._shopCartItem);
    this._shopCartItem = null;
    ObjectUtils.disposeObject(this._commodityPricesText1);
    this._commodityPricesText1 = null;
    ObjectUtils.disposeObject(this._commodityPricesText2);
    this._commodityPricesText1 = null;
    ObjectUtils.disposeObject(this._commodityPricesText3);
    this._commodityPricesText1 = null;
    ObjectUtils.disposeObject(this._purchaseConfirmationBtn);
    this._purchaseConfirmationBtn = null;
    ObjectUtils.disposeObject(this._numberSelecter);
    this._numberSelecter = null;
    if (this._commodityPricesText2Label) {
      ObjectUtils.disposeObject(this._commodityPricesText2Label);
    }
    this._commodityPricesText2Label = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BuySingleGoodsView, "shop.view.BuySingleGoodsView", {
  implements: [Disposeable],
  fields(this: BuySingleGoodsView) {
    this._frame ??= null;
    this._shopCartItem ??= null;
    this._commodityPricesText1 ??= null;
    this._commodityPricesText2 ??= null;
    this._commodityPricesText3 ??= null;
    this._purchaseConfirmationBtn ??= null;
    this._numberSelecter ??= null;
    this._goodsID ??= 0;
    this._commodityPricesText2Label ??= null;
  },
  describe: "a:goodsID:int:writeonly",
});
