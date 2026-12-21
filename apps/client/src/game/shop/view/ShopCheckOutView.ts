// Gerado de `shop/view/ShopCheckOutView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $is, $m, int, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ShopCartItem } from "./ShopCartItem";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { FilterWordManager } from "../../ddt/utils/FilterWordManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Scale9CornerImage } from "../../com/pickgliss/ui/image/Scale9CornerImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ShopController } from "../ShopController";
import type { Frame } from "../../com/pickgliss/ui/controls/Frame";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { ShopModel } from "../ShopModel";
import type { ShopPresentView } from "./ShopPresentView";
import type { ShopPresentClearingFrame } from "./ShopPresentClearingFrame";
import type { Event } from "@ddt/flash/events/Event";

export class ShopCheckOutView extends Sprite {
  declare _bg: Scale9CornerImage;
  declare _commodityNumberText: FilterFrameText;
  declare _commodityPricesText1: FilterFrameText;
  declare _commodityPricesText2: FilterFrameText;
  declare _commodityPricesText3: FilterFrameText;
  declare _purchaseConfirmationBtn: BaseButton;
  declare _giftsBtn: BaseButton;
  declare _saveImageBtn: BaseButton;
  declare _buyArray: any[];
  declare _cartList: VBox;
  declare _cartScroll: ScrollPanel;
  declare _controller: ShopController;
  declare _frame: Frame;
  declare _giveArray: any[];
  declare _innerBg1: Bitmap;
  declare _innerBg: Bitmap;
  declare _model: ShopModel;
  declare _tempList: any[];
  declare _type: number;
  declare _extraTextButton: BaseButton;
  declare _isDisposed: boolean;
  declare shopPresent: ShopPresentView;
  declare _list: any[];
  declare _shopPresentClearingFrame: ShopPresentClearingFrame;

  static readonly COUNT: number = 3;
  static readonly GIFT: number = 1;
  static readonly LACK: number = 1;
  static readonly MEDAL: number = 2;
  static readonly MONEY: number = 0;
  static readonly PLAYER: number = 0;
  static readonly PRESENT: number = 2;
  static readonly PURCHASE: number = 1;
  static readonly SAVE: number = 3;

  constructor() {
    super();
    $init(this);
  }

  drawFrame(): void {
    this._frame = ComponentFactory.Instance.creatComponentByStylename("shop.CheckOutViewFrame");
    this._frame.titleText = LanguageMgr.GetTranslation("shop.Shop.car");
    this.addChild(this._frame);
  }

  drawItemCountField(): void {
    this._innerBg1 = ComponentFactory.Instance.creatBitmap("asset.shop.CheckOutViewBg1");
    this._frame.addToContent(this._innerBg1);
    this._commodityNumberText = ComponentFactory.Instance.creatComponentByStylename("shop.CommodityNumberText");
    this._frame.addToContent(this._commodityNumberText);
  }

  drawPayListField(): void {
    this._innerBg = ComponentFactory.Instance.creatBitmap("asset.shop.CheckOutViewBg");
    this._commodityPricesText1 = ComponentFactory.Instance.creatComponentByStylename("shop.CommodityPricesText1");
    this._commodityPricesText2 = ComponentFactory.Instance.creatComponentByStylename("shop.CommodityPricesText2");
    this._commodityPricesText3 = ComponentFactory.Instance.creatComponentByStylename("shop.CommodityPricesText3");
    this._frame.addToContent(this._innerBg);
    this._frame.addToContent(this._commodityPricesText1);
    this._frame.addToContent(this._commodityPricesText2);
    this._frame.addToContent(this._commodityPricesText3);
  }

  init(): void {
    this._cartList = new VBox();
    this.drawFrame();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("shop.CheckOutViewBg");
    this._purchaseConfirmationBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PurchaseConfirmation");
    this._purchaseConfirmationBtn.visible = false;
    this._giftsBtn = ComponentFactory.Instance.creatComponentByStylename("shop.GiftsBtn");
    this._giftsBtn.visible = false;
    this._saveImageBtn = ComponentFactory.Instance.creatComponentByStylename("shop.SaveImageBtn");
    this._saveImageBtn.visible = false;
    this._cartScroll = ComponentFactory.Instance.creatComponentByStylename("shop.CheckOutViewItemList");
    this._extraTextButton = ComponentFactory.Instance.creatComponentByStylename("shop.PurchaseConfirmation");
    this._cartScroll.setView(this._cartList);
    this._cartScroll.vScrollProxy = ScrollPanel.ON;
    this._cartList.spacing = 5;
    this._cartList.strictSize = 80;
    this._cartList.isReverAdd = true;
    this._frame.addToContent(this._bg);
    this.drawItemCountField();
    this.drawPayListField();
    this._frame.addToContent(this._cartScroll);
    this._frame.addToContent(this._purchaseConfirmationBtn);
    this._frame.addToContent(this._giftsBtn);
    this._frame.addToContent(this._saveImageBtn);
    this.setList(this._tempList);
    this.updateTxt();
    if (this._type == ShopCheckOutView.SAVE) {
      this._saveImageBtn.visible = true;
    }
    else if (this._type == ShopCheckOutView.PURCHASE) {
      this._purchaseConfirmationBtn.visible = true;
    }
    else if (this._type == ShopCheckOutView.PRESENT) {
      this._giftsBtn.visible = true;
    }
  }

  initEvent(): void {
    this._extraTextButton.addEventListener(MouseEvent.CLICK, $m(this, "__purchaseConfirmationBtnClick"));
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.BUY_GOODS, $m(this, "onBuyedGoods"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.GOODS_PRESENT, $m(this, "onPresent"));
    this._purchaseConfirmationBtn.addEventListener(MouseEvent.CLICK, $m(this, "__purchaseConfirmationBtnClick"));
    this._saveImageBtn.addEventListener(MouseEvent.CLICK, $m(this, "__purchaseConfirmationBtnClick"));
    this._giftsBtn.addEventListener(MouseEvent.CLICK, $m(this, "__purchaseConfirmationBtnClick"));
  }

  __purchaseConfirmationBtnClick(param1: MouseEvent = null): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (this._type == ShopCheckOutView.SAVE) {
      if (this._model.canBuyLeastOneGood(this._model.currentTempList)) {
        this.saveFigureCheckOut();
        this._model.clearCurrentTempList(!!this._model.fittingSex ? int(int(1)) : int(int(2)));
      }
      else if (this._model.currentTempList.some($m(this, "isMoneyGoods"))) {
        LeavePageManager.showFillFrame();
      }
      else {
        MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.lackCoin"));
      }
    }
    else {
      if (this._type == ShopCheckOutView.PURCHASE) {
        if (this._model.canBuyLeastOneGood(this._model.allItems)) {
          this.shopCarCheckOut();
        }
        else if (this._model.allItems.some($m(this, "isMoneyGoods"))) {
          LeavePageManager.showFillFrame();
        }
        else {
          MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.lackCoin"));
        }
        return;
      }
      if (this._type == ShopCheckOutView.PRESENT) {
        this.presentCheckOut();
      }
    }
  }

  addItemEvent(param1: ShopCartItem): void {
    param1.addEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
    param1.addEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__conditionChange"));
  }

  removeItemEvent(param1: ShopCartItem): void {
    param1.removeEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__deleteItem"));
    param1.removeEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__conditionChange"));
  }

  setList(param1: any[]): void {
    var _loc2_: ShopCarItemInfo = null;
    var _loc3_: ShopCartItem = null;
    var _loc4_: ShopCartItem = null;
    while (this._cartList.numChildren > 0) {
      _loc3_ = $as(this._cartList.getChildAt(this._cartList.numChildren - 1), ShopCartItem);
      this.removeItemEvent(_loc3_);
      this._cartList.removeChild(_loc3_);
      _loc3_.dispose();
      _loc3_ = null;
    }
    this._list = param1;
    for (_loc2_ of $each(param1)) {
      _loc4_ = this.createShopItem();
      _loc4_.shopItemInfo = _loc2_;
      _loc4_.setColor(_loc2_.Color);
      this._cartList.addChild(_loc4_);
      this.addItemEvent(_loc4_);
    }
    this._cartScroll.invalidateViewport();
    this.updateTxt();
  }

  createShopItem(): ShopCartItem {
    return new ShopCartItem();
  }

  setup(param1: ShopController, param2: ShopModel, param3: any[], param4: number): void {
    param4 |= 0;
    this._controller = param1;
    this._model = param2;
    this._tempList = param3;
    this._type = param4;
    this._isDisposed = false;
    this.visible = true;
    this.init();
    this.initEvent();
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
    if (this._type == ShopCheckOutView.SAVE) {
      this._controller.removeTempEquip(_loc3_);
      this.updateTxt();
      this._cartScroll.invalidateViewport();
      if (this._model.currentTempList.length == 0) {
        this.dispose();
      }
    }
    if (this._type == ShopCheckOutView.PURCHASE) {
      this._controller.removeFromCar(_loc3_);
      this.updateTxt();
      this._cartScroll.invalidateViewport();
      if (this._model.allItems.length == 0) {
        this.dispose();
      }
    }
    if (this._type == ShopCheckOutView.PRESENT) {
      this._controller.removeFromCar(_loc3_);
      this._tempList.splice(this._tempList.indexOf(_loc3_), 1);
      this.updateTxt();
      this._cartScroll.invalidateViewport();
      if (this._tempList.length == 0) {
        this.dispose();
      }
    }
  }

  __frameEventHandler(param1: FrameEvent): void {
    switch (param1.responseCode) {
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        SoundManager.instance.play("008");
        this.dispose();
    }
  }

  get extraButton(): BaseButton {
    return this._extraTextButton;
  }

  removeEvent(): void {
    this._extraTextButton.removeEventListener(MouseEvent.CLICK, $m(this, "__dispatchFrameEvent"));
    this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.BUY_GOODS, $m(this, "onBuyedGoods"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.GOODS_PRESENT, $m(this, "onPresent"));
    this._purchaseConfirmationBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__purchaseConfirmationBtnClick"));
    this._saveImageBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__purchaseConfirmationBtnClick"));
    this._giftsBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__purchaseConfirmationBtnClick"));
  }

  __dispatchFrameEvent(param1: MouseEvent): void {
    this._frame.dispatchEvent(new FrameEvent(FrameEvent.SUBMIT_CLICK));
  }

  isMoneyGoods(param1: any, param2: number, param3: any[]): boolean {
    param2 |= 0;
    if ($is(param1, ShopItemInfo)) {
      return (param1 as ShopItemInfo).getItemPrice(1).IsMoneyType;
    }
    return false;
  }

  notPresentGoods(): any[] {
    var _loc2_: ShopCarItemInfo = null;
    var _loc1_: any[] = [];
    for (_loc2_ of $each(this._tempList)) {
      if (this._giveArray.indexOf(_loc2_) == -1) {
        _loc1_.push(_loc2_);
      }
    }
    return _loc1_;
  }

  onBuyedGoods(param1: CrazyTankSocketEvent): void {
    var _loc4_: ShopCarItemInfo = null;
    var _loc5_: number = 0;
    param1.pkg.position = uint(SocketManager.PACKAGE_CONTENT_START_INDEX);
    var _loc2_: number = param1.pkg.readInt();
    var _loc3_: boolean = false;
    if (_loc2_ != 0) {
      if (this._type == ShopCheckOutView.SAVE) {
        this._model.clearCurrentTempList(!!this._model.fittingSex ? int(int(1)) : int(int(2)));
      }
      else if (this._type == ShopCheckOutView.PURCHASE) {
        this._model.clearAllitems();
      }
    }
    else if (this._type == ShopCheckOutView.SAVE) {
      this._model.clearCurrentTempList(!!this._model.fittingSex ? int(int(1)) : int(int(2)));
      for (_loc4_ of $each(this._model.currentLeftList)) {
        this._model.addTempEquip(_loc4_);
      }
      this.setList(this._model.currentTempList);
      if (this._model.currentTempList.length < 1) {
        _loc3_ = true;
      }
    }
    else if (this._type == ShopCheckOutView.PURCHASE) {
      _loc5_ = 0;
      while (_loc5_ < this._buyArray.length) {
        this._model.removeFromShoppingCar($as(this._buyArray[_loc5_], ShopCarItemInfo));
        _loc5_++;
      }
      this.setList(this._model.allItems);
      if (this._model.allItems.length < 1) {
        _loc3_ = true;
      }
    }
    if (_loc2_ != 0) {
      this.dispose();
    }
    else if (_loc3_) {
      this.dispose();
    }
  }

  onPresent(param1: CrazyTankSocketEvent): void {
    this._shopPresentClearingFrame.presentBtn.enable = true;
    this._shopPresentClearingFrame.dispose();
    this._shopPresentClearingFrame = null;
    this.visible = true;
    var _loc2_: boolean = param1.pkg.readBoolean();
    var _loc3_: number = 0;
    while (_loc3_ < this._giveArray.length) {
      this._model.removeFromShoppingCar($as(this._giveArray[_loc3_], ShopCarItemInfo));
      this._tempList.splice(this._tempList.indexOf($as(this._giveArray[_loc3_], ShopCarItemInfo)), 1);
      _loc3_++;
    }
    if (this._tempList.length == 0) {
      this.dispose();
      return;
    }
    if (this._tempList.length > 0) {
      this.setList(this.notPresentGoods());
      return;
    }
  }

  presentCheckOut(): void {
    this._giveArray = ShopManager.Instance.giveGift(this._model.allItems, this._model.Self);
    this._model.pickOutLeftItems(this._giveArray);
    if (this._giveArray.length > 0) {
      this._shopPresentClearingFrame = ComponentFactory.Instance.creatComponentByStylename("core.shop.ShopPresentClearingFrame");
      this._shopPresentClearingFrame.show();
      this._shopPresentClearingFrame.presentBtn.addEventListener(MouseEvent.CLICK, $m(this, "__presentBtnClick"));
      this._shopPresentClearingFrame.addEventListener(FrameEvent.RESPONSE, $m(this, "__shopPresentClearingFrameResponseHandler"));
      this.visible = false;
    }
    else {
      LeavePageManager.showFillFrame();
    }
  }

  __shopPresentClearingFrameResponseHandler(param1: FrameEvent): void {
    this._shopPresentClearingFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__shopPresentClearingFrameResponseHandler"));
    if (param1.responseCode == FrameEvent.CLOSE_CLICK || param1.responseCode == FrameEvent.ESC_CLICK) {
      StageReferance.stage.focus = this._frame;
      this.visible = true;
    }
  }

  __presentBtnClick(param1: MouseEvent): void {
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
    this._shopPresentClearingFrame.presentBtn.enable = false;
    this._controller.presentItems(this._tempList, this._shopPresentClearingFrame.textArea.text, this._shopPresentClearingFrame.nameInput.text);
  }

  saveFigureCheckOut(): void {
    this._buyArray = ShopManager.Instance.buyIt(this._model.currentTempList);
    this._model.pickOutLeftItems(this._buyArray);
    this._controller.buyItems(this._model.currentTempList, true, this._model.currentModel.Skin);
  }

  shopCarCheckOut(): void {
    this._buyArray = ShopManager.Instance.buyIt(this._model.allItems);
    this._model.pickOutLeftItems(this._buyArray);
    this._controller.buyItems(this._model.allItems, false);
  }

  updateTxt(): void {
    var _loc1_: any[] = this._type == ShopCheckOutView.SAVE ? this._model.currentTempList : this._model.allItems;
    if (this._type == ShopCheckOutView.PRESENT) {
      _loc1_ = this._tempList;
    }
    var _loc2_: any[] = this._model.calcPrices(_loc1_);
    this._commodityNumberText.text = String(_loc1_.length);
    this._commodityPricesText1.text = String(_loc2_[ShopCheckOutView.MONEY + 1]);
    this._commodityPricesText2.text = String(_loc2_[ShopCheckOutView.GIFT + 1]);
    this._commodityPricesText3.text = String(_loc2_[ShopCheckOutView.MEDAL + 1]);
  }

  dispose(): void {
    var _loc1_: ShopCartItem = null;
    if (this._shopPresentClearingFrame) {
      if (this._shopPresentClearingFrame.presentBtn) {
        this._shopPresentClearingFrame.presentBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__presentBtnClick"));
      }
      this._shopPresentClearingFrame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__shopPresentClearingFrameResponseHandler"));
      this._shopPresentClearingFrame.dispose();
      this._shopPresentClearingFrame = null;
    }
    if (!this._isDisposed) {
      this.removeEvent();
      ObjectUtils.disposeAllChildren(this);
      while (this._cartList.numChildren > 0) {
        _loc1_ = $as(this._cartList.getChildAt(this._cartList.numChildren - 1), ShopCartItem);
        this.removeItemEvent(_loc1_);
        this._cartList.removeChild(_loc1_);
        _loc1_.dispose();
        _loc1_ = null;
      }
      this._extraTextButton.dispose();
      this._extraTextButton = null;
      this._bg = null;
      this._buyArray = null;
      this._cartList = null;
      this._cartScroll = null;
      this._controller = null;
      this._giveArray = null;
      this._innerBg = null;
      this._frame = null;
      this.shopPresent = null;
      this._commodityNumberText = null;
      this._commodityPricesText1 = null;
      this._commodityPricesText2 = null;
      this._commodityPricesText3 = null;
      this._purchaseConfirmationBtn = null;
      this._giftsBtn = null;
      this._saveImageBtn = null;
      this._innerBg1 = null;
      this._innerBg = null;
      this._model = null;
      if (this.parent) {
        this.parent.removeChild(this);
      }
      this._isDisposed = true;
    }
  }

}
$class(ShopCheckOutView, "shop.view.ShopCheckOutView", {
  implements: [Disposeable],
  fields(this: ShopCheckOutView) {
    this._bg ??= null;
    this._commodityNumberText ??= null;
    this._commodityPricesText1 ??= null;
    this._commodityPricesText2 ??= null;
    this._commodityPricesText3 ??= null;
    this._purchaseConfirmationBtn ??= null;
    this._giftsBtn ??= null;
    this._saveImageBtn ??= null;
    this._buyArray ??= null;
    this._cartList ??= null;
    this._cartScroll ??= null;
    this._controller ??= null;
    this._frame ??= null;
    this._giveArray ??= null;
    this._innerBg1 ??= null;
    this._innerBg ??= null;
    this._model ??= null;
    this._tempList ??= null;
    this._type ??= 0;
    this._extraTextButton ??= null;
    this._isDisposed ??= false;
    this.shopPresent ??= null;
    this._list ??= null;
    this._shopPresentClearingFrame ??= null;
    this._buyArray = new Array();
    this._giveArray = new Array();
  },
  describe: "a:extraButton:com.pickgliss.ui.controls::BaseButton:readonly",
});
