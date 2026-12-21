// Gerado de `shop/manager/ShopGiftsManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { ShopCartItem } from "../view/ShopCartItem";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import type { Frame } from "../../com/pickgliss/ui/controls/Frame";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { NumberSelecter } from "../../com/pickgliss/ui/controls/NumberSelecter";
import type { ShopPresentClearingFrame } from "../view/ShopPresentClearingFrame";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ScaleBitmapImage } from "../../com/pickgliss/ui/image/ScaleBitmapImage";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { GradientText } from "../../com/pickgliss/ui/text/GradientText";

export class ShopGiftsManager {
  declare _frame: Frame;
  declare _shopCartItem: ShopCartItem;
  declare _commodityPricesText1: FilterFrameText;
  declare _commodityPricesText2: FilterFrameText;
  declare _commodityPricesText3: FilterFrameText;
  declare _giftsBtn: BaseButton;
  declare _numberSelecter: NumberSelecter;
  declare _goodsID: number;
  declare _shopPresentClearingFrame: ShopPresentClearingFrame;
  declare _isDiscountType: boolean;
  declare _type: number;

  static _instance: ShopGiftsManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): ShopGiftsManager {
    if (ShopGiftsManager._instance == null) {
      ShopGiftsManager._instance = new ShopGiftsManager();
    }
    return ShopGiftsManager._instance;
  }

  buy(param1: number, param2: boolean = false, param3: number = 1): void {
    param1 |= 0; param3 |= 0;
    if (this._frame) {
      return;
    }
    this._goodsID = param1;
    this._isDiscountType = param2;
    this._type = param3;
    this.initView();
    this.addEvent();
    LayerManager.Instance.addToLayer(this._frame, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  initView(): void {
    var _loc5_: ShopCarItemInfo = null;
    this._frame = ComponentFactory.Instance.creatComponentByStylename("core.shop.CheckOutViewFrame");
    this._frame.titleText = LanguageMgr.GetTranslation("shop.view.present");
    var _loc1_: Scale9CornerImage = ComponentFactory.Instance.creatComponentByStylename("core.shop.CheckOutViewBg");
    this._frame.addToContent(_loc1_);
    this._giftsBtn = ComponentFactory.Instance.creatComponentByStylename("core.shop.GiftsBtn");
    this._frame.addToContent(this._giftsBtn);
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.shop.CheckOutViewBg");
    PositionUtils.setPos(_loc2_, "shop.CheckOutViewBgPos");
    this._frame.addToContent(_loc2_);
    var _loc3_: ScaleBitmapImage = ComponentFactory.Instance.creatComponentByStylename("core.shop.NumberSelecterTextBg");
    PositionUtils.setPos(_loc3_, "shop.NumberSelecterTextBgPos");
    this._frame.addToContent(_loc3_);
    var _loc4_: ShopItemInfo = null;
    if (!this._isDiscountType) {
      _loc4_ = ShopManager.Instance.getShopItemByGoodsID(this._goodsID);
      if (_loc4_ == null) {
        _loc4_ = ShopManager.Instance.getGoodsByTemplateID(this._goodsID);
      }
    }
    _loc5_ = new ShopCarItemInfo(_loc4_.GoodsID, _loc4_.TemplateID);
    ObjectUtils.copyProperties(_loc5_, _loc4_);
    this._shopCartItem = new ShopCartItem();
    PositionUtils.setPos(this._shopCartItem, "shop.shopCartItemPos");
    this._shopCartItem.closeBtn.visible = false;
    this._shopCartItem.shopItemInfo = _loc5_;
    this._shopCartItem.setColor(_loc5_.Color);
    this._frame.addToContent(this._shopCartItem);
    var _loc6_: GradientText = ComponentFactory.Instance.creatComponentByStylename("vipName");
    PositionUtils.setPos(_loc6_, "shop.ShopBuyManagerTextImgPos");
    _loc6_.text = LanguageMgr.GetTranslation("shop.manager.ShopBuyManager.textImg");
    this._frame.addToContent(_loc6_);
    this._numberSelecter = ComponentFactory.Instance.creatComponentByStylename("core.shop.NumberSelecter");
    this._frame.addToContent(this._numberSelecter);
    this._commodityPricesText1 = ComponentFactory.Instance.creatComponentByStylename("core.shop.CommodityPricesText");
    PositionUtils.setPos(this._commodityPricesText1, "shop.commodityPricesText1Pos");
    this._commodityPricesText1.text = "0";
    this._frame.addToContent(this._commodityPricesText1);
    this._commodityPricesText2 = ComponentFactory.Instance.creatComponentByStylename("core.shop.CommodityPricesText");
    PositionUtils.setPos(this._commodityPricesText2, "shop.commodityPricesText2Pos");
    this._commodityPricesText2.text = "0";
    this._frame.addToContent(this._commodityPricesText2);
    this._commodityPricesText3 = ComponentFactory.Instance.creatComponentByStylename("core.shop.CommodityPricesText");
    PositionUtils.setPos(this._commodityPricesText3, "shop.commodityPricesText3Pos");
    this._commodityPricesText3.text = "0";
    this._frame.addToContent(this._commodityPricesText3);
    this.updateCommodityPrices();
  }

  addEvent(): void {
    this._giftsBtn.addEventListener(MouseEvent.CLICK, $m(this, "__giftsBtnClick"));
    this._numberSelecter.addEventListener(Event.CHANGE, $m(this, "__numberSelecterChange"));
    this._shopCartItem.addEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__shopCartItemChange"));
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GOODS_PRESENT, $m(this, "onPresent"));
  }

  removeEvent(): void {
    this._giftsBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__giftsBtnClick"));
    this._numberSelecter.removeEventListener(Event.CHANGE, $m(this, "__numberSelecterChange"));
    this._shopCartItem.removeEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__shopCartItemChange"));
    this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__framePesponse"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GOODS_PRESENT, $m(this, "onPresent"));
  }

  updateCommodityPrices(): void {
    this._commodityPricesText1.text = (this._shopCartItem.shopItemInfo.getCurrentPrice().moneyValue * this._numberSelecter.currentValue).toString();
    this._commodityPricesText2.text = (this._shopCartItem.shopItemInfo.getCurrentPrice().giftValue * this._numberSelecter.currentValue).toString();
    this._commodityPricesText3.text = (this._shopCartItem.shopItemInfo.getCurrentPrice().medalValue * this._numberSelecter.currentValue).toString();
  }

  __giftsBtnClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._shopPresentClearingFrame = ComponentFactory.Instance.creatComponentByStylename("core.shop.ShopPresentClearingFrame");
    this._shopPresentClearingFrame.show();
    this._shopPresentClearingFrame.presentBtn.addEventListener(MouseEvent.CLICK, $m(this, "__presentBtnClick"));
    this._shopPresentClearingFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__responseHandler"));
  }

  __responseHandler(param1: FrameEvent): void {
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      StageReferance.stage.focus = this._frame;
    }
  }

  __presentBtnClick(param1: MouseEvent): void {
    var _loc10_: ShopCarItemInfo = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this._shopPresentClearingFrame.nameInput.text == "") {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIPresentView.give"));
      return;
    }
    if (FilterWordManager.IsNullorEmpty(this._shopPresentClearingFrame.nameInput.text)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.ShopIIPresentView.space"));
      return;
    }
    var _loc2_: number = this._shopCartItem.shopItemInfo.getCurrentPrice().moneyValue;
    if (PlayerManager.Instance.Self.Money < _loc2_ && _loc2_ != 0) {
      LeavePageManager.showFillFrame();
      return;
    }
    this._shopPresentClearingFrame.presentBtn.enable = false;
    var _loc3_: any[] = new Array();
    var _loc4_: any[] = new Array();
    var _loc5_: any[] = new Array();
    var _loc6_: any[] = new Array();
    var _loc7_: any[] = new Array();
    var _loc8_: number = 0;
    while (_loc8_ < this._numberSelecter.currentValue) {
      _loc10_ = this._shopCartItem.shopItemInfo;
      _loc3_.push(_loc10_.GoodsID);
      _loc4_.push(_loc10_.currentBuyType);
      _loc5_.push(_loc10_.Color);
      _loc6_.push("");
      _loc7_.push("");
      _loc8_++;
    }
    var _loc9_: string = FilterWordManager.filterWrod(this._shopPresentClearingFrame.textArea.text);
    SocketManager.Instance.out.sendPresentGoods(_loc3_, _loc4_, _loc5_, _loc9_, this._shopPresentClearingFrame.nameInput.text);
  }

  onPresent(param1: CrazyTankSocketEvent): void {
    this._shopPresentClearingFrame.presentBtn.enable = true;
    this._shopPresentClearingFrame.presentBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__presentBtnClick"));
    this._shopPresentClearingFrame.dispose();
    this._shopPresentClearingFrame = null;
    var _loc2_: boolean = param1.pkg.readBoolean();
    this.dispose();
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
    ObjectUtils.disposeObject(this._giftsBtn);
    this._giftsBtn = null;
    ObjectUtils.disposeObject(this._numberSelecter);
    this._numberSelecter = null;
  }

}
$class(ShopGiftsManager, "shop.manager.ShopGiftsManager", {
  fields(this: ShopGiftsManager) {
    this._frame ??= null;
    this._shopCartItem ??= null;
    this._commodityPricesText1 ??= null;
    this._commodityPricesText2 ??= null;
    this._commodityPricesText3 ??= null;
    this._giftsBtn ??= null;
    this._numberSelecter ??= null;
    this._goodsID ??= 0;
    this._shopPresentClearingFrame ??= null;
    this._isDiscountType = true;
    this._type = 0;
  },
});
