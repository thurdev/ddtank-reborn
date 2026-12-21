// Gerado de `shop/view/ShopRechargeEquipView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, uint } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ItemPrice } from "../../ddt/data/goods/ItemPrice";
import { ScrollPanel } from "../../com/pickgliss/ui/controls/ScrollPanel";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { AlertInfo } from "../../com/pickgliss/ui/vo/AlertInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import { ShopRechargeEquipViewItem } from "./ShopRechargeEquipViewItem";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { MessageTipManager } from "../../ddt/manager/MessageTipManager";
import { ShopCartItem } from "./ShopCartItem";
import { PlayerPropertyEvent } from "../../ddt/events/PlayerPropertyEvent";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { SimpleBitmapButton } from "../../com/pickgliss/ui/controls/SimpleBitmapButton";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Event } from "@ddt/flash/events/Event";
import type { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";

export class ShopRechargeEquipView extends Sprite {
  declare price: ItemPrice;
  declare _bg: Bitmap;
  declare _frame: BaseAlerFrame;
  declare _chargeBtn: SimpleBitmapButton;
  declare _itemContainer: VBox;
  declare _scrollPanel: ScrollPanel;
  declare _equipList: any[];
  declare _costMoneyTxt: FilterFrameText;
  declare _costGiftTxt: FilterFrameText;
  declare _playerMoneyTxt: FilterFrameText;
  declare _playerGiftTxt: FilterFrameText;
  declare _currentCountTxt: FilterFrameText;
  declare _affirmContinuBt: SimpleBitmapButton;

  constructor() {
    super();
    $init(this);
    this.init();
  }

  init(): void {
    this._frame = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewFrame");
    this._bg = ComponentFactory.Instance.creatBitmap("asset.shop.ShopRechargeGoodsBg");
    this._chargeBtn = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewChargeBtn");
    this._scrollPanel = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewItemList");
    this._itemContainer = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemContainer");
    this._costMoneyTxt = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewCostMoney");
    this._costGiftTxt = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewCostGift");
    this._playerMoneyTxt = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewPlayerMoney");
    this._playerGiftTxt = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewPlayerGift");
    this._currentCountTxt = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewCurrentCount");
    this._affirmContinuBt = ComponentFactory.Instance.creatComponentByStylename("shop.affirmContinuBt");
    var _loc1_: AlertInfo = new AlertInfo(LanguageMgr.GetTranslation("tank.view.continuation.contiuationTitle"), LanguageMgr.GetTranslation("tank.view.common.AddPricePanel.xu"), LanguageMgr.GetTranslation("cancel"), false, false);
    this._frame.info = _loc1_;
    this._equipList = PlayerManager.Instance.Self.OvertimeListByBody;
    this._scrollPanel.vScrollProxy = ScrollPanel.ON;
    this._scrollPanel.setView(this._itemContainer);
    this._itemContainer.spacing = 5;
    this._itemContainer.strictSize = 80;
    this._scrollPanel.invalidateViewport();
    this._frame.moveEnable = false;
    this._frame.addToContent(this._bg);
    this._frame.addToContent(this._chargeBtn);
    this._frame.addToContent(this._scrollPanel);
    this._frame.addToContent(this._costMoneyTxt);
    this._frame.addToContent(this._costGiftTxt);
    this._frame.addToContent(this._playerMoneyTxt);
    this._frame.addToContent(this._playerGiftTxt);
    this._frame.addToContent(this._currentCountTxt);
    this._frame.addToContent(this._affirmContinuBt);
    this.setList();
    this.__onPlayerPropertyChange();
    this._chargeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__onChargeClick"));
    this._frame.addEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._affirmContinuBt.addEventListener(MouseEvent.CLICK, $m(this, "_clickContinuBt"));
    this.addChild(this._frame);
  }

  __frameEventHandler(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.SUBMIT_CLICK:
        if (PlayerManager.Instance.Self.bagLocked) {
          BaglockedManager.Instance.show();
        }
        else {
          this.payAll();
        }
        break;
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        InventoryItemInfo.startTimer();
        this.dispose();
    }
  }

  _clickContinuBt(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
    }
    else {
      this.payAll();
    }
  }

  __onChargeClick(param1: Event): void {
    LeavePageManager.leaveToFillPath();
  }

  payAll(): void {
    var _loc3_: any[] = null;
    var _loc4_: any[] = null;
    var _loc5_: any[] = null;
    var _loc6_: ShopCarItemInfo = null;
    var _loc7_: ShopRechargeEquipViewItem = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: ShopRechargeEquipViewItem = null;
    var _loc11_: boolean = false;
    var _loc1_: any[] = this.shopInfoList;
    var _loc2_: any[] = ShopManager.Instance.buyIt(this.shopInfoListWithOutDelete);
    if (_loc2_.length > 0) {
      _loc3_ = new Array();
      _loc4_ = new Array();
      _loc5_ = new Array();
      for (_loc6_ of $each(_loc2_)) {
        _loc9_ = uint(_loc1_.indexOf(_loc6_));
        _loc10_ = $as(this._itemContainer.getChildAt(_loc9_), ShopRechargeEquipViewItem);
        _loc4_.push(_loc10_.info);
        _loc5_.push(_loc10_);
      }
      for (_loc7_ of $each(_loc5_)) {
        this._itemContainer.removeChild(_loc7_);
      }
      this._scrollPanel.invalidateViewport();
      _loc8_ = 0;
      while (_loc8_ < _loc2_.length) {
        _loc11_ = _loc4_[_loc8_].Place <= 30;
        _loc3_.push([_loc4_[_loc8_].BagType, _loc4_[_loc8_].Place, _loc2_[_loc8_].GoodsID, _loc2_[_loc8_].currentBuyType, _loc11_]);
        _loc8_++;
      }
      this.updateTxt();
      SocketManager.Instance.out.sendGoodsContinue(_loc3_);
      if (this._itemContainer.numChildren <= 0) {
        this.dispose();
      }
      else if (this.shopInfoListWithOutDelete.length > 0) {
        this.showAlert();
      }
    }
    else if (this.shopInfoListWithOutDelete.length != 0) {
      this.showAlert();
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("tank.view.continuation.contiuationFailed"));
    }
  }

  setList(): void {
    var i: InventoryItemInfo = null;
    var item: ShopRechargeEquipViewItem = null;
    this._equipList.sort((param1: InventoryItemInfo, param2: InventoryItemInfo): number => {
      var _loc3_: any[] = [7, 5, 1, 17, 8, 9, 14, 6, 13, 15, 3, 4, 2];
      var _loc4_: number = uint(_loc3_.indexOf(param1.CategoryID));
      var _loc5_: number = uint(_loc3_.indexOf(param2.CategoryID));
      if (_loc4_ < _loc5_) {
        return -1;
      }
      if (_loc4_ == _loc5_) {
        return 0;
      }
      return 1;
    });
    for (i of $each(this._equipList)) {
      if (ShopManager.Instance.canAddPrice(i.TemplateID)) {
        item = new ShopRechargeEquipViewItem();
        item.itemInfo = i;
        item.setColor(i.Color);
        item.addEventListener(ShopCartItem.DELETE_ITEM, $m(this, "__onItemDelete"));
        item.addEventListener(ShopCartItem.CONDITION_CHANGE, $m(this, "__onItemChange"));
        this._itemContainer.addChild(item);
      }
    }
    this._scrollPanel.invalidateViewport();
    this.updateTxt();
  }

  __onItemDelete(param1: Event): void {
  }

  __onItemChange(param1: Event): void {
    this.updateTxt();
  }

  get shopInfoListWithOutDelete(): any[] {
    var _loc3_: ShopRechargeEquipViewItem = null;
    var _loc1_: any[] = new Array();
    var _loc2_: number = 0;
    while (_loc2_ < this._itemContainer.numChildren) {
      _loc3_ = $as(this._itemContainer.getChildAt(_loc2_), ShopRechargeEquipViewItem);
      if (_loc3_ && !_loc3_.isDelete) {
        _loc1_.push(_loc3_.shopItemInfo);
      }
      _loc2_++;
    }
    return _loc1_;
  }

  get shopInfoList(): any[] {
    var _loc3_: ShopRechargeEquipViewItem = null;
    var _loc1_: any[] = new Array();
    var _loc2_: number = 0;
    while (_loc2_ < this._itemContainer.numChildren) {
      _loc3_ = $as(this._itemContainer.getChildAt(_loc2_), ShopRechargeEquipViewItem);
      _loc1_.push(_loc3_.shopItemInfo);
      _loc2_++;
    }
    return _loc1_;
  }

  updateTxt(): void {
    var _loc3_: ShopCarItemInfo = null;
    var _loc1_: any[] = this.shopInfoListWithOutDelete;
    var _loc2_: number = uint(_loc1_.length);
    this._currentCountTxt.text = String(_loc2_);
    if (_loc2_ == 0) {
      this._affirmContinuBt.enable = false;
    }
    else {
      this._affirmContinuBt.enable = true;
    }
    this._frame.submitButtonEnable = _loc2_ <= 0 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    this.price = new ItemPrice(null, null, null);
    for (_loc3_ of $each(_loc1_)) {
      this.price.addItemPrice(_loc3_.getCurrentPrice());
    }
    this._costMoneyTxt.text = String(this.price.moneyValue);
    this._costGiftTxt.text = String(this.price.giftValue);
    this.updataTextColor();
    PlayerManager.Instance.Self.addEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onPlayerPropertyChange"), false, 0, true);
  }

  __onPlayerPropertyChange(param1: Event = null): void {
    this._playerMoneyTxt.text = String(PlayerManager.Instance.Self.Money);
    this._playerGiftTxt.text = String(PlayerManager.Instance.Self.Gift);
    this.updataTextColor();
  }

  updataTextColor(): void {
    if (this.price) {
      if (this.price.moneyValue > PlayerManager.Instance.Self.Money) {
        this._costMoneyTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitWarningTF"));
      }
      else {
        this._costMoneyTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitTF"));
      }
      if (this.price.giftValue > PlayerManager.Instance.Self.Gift) {
        this._costGiftTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitWarningTF"));
      }
      else {
        this._costGiftTxt.setTextFormat(ComponentFactory.Instance.model.getSet("shop.DigitTF"));
      }
    }
  }

  showAlert(): void {
    var _loc1_: BaseAlerFrame = null;
    if (this.price.moneyValue > PlayerManager.Instance.Self.Money) {
      _loc1_ = LeavePageManager.showFillFrame();
    }
    else if (this.price.giftValue > PlayerManager.Instance.Self.Gift) {
      _loc1_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.view.transfer.StoreIITransferBG.lijinbuzu"), LanguageMgr.GetTranslation("ok"), "", true, false, false, LayerManager.ALPHA_BLOCKGOUND);
    }
    _loc1_.moveEnable = false;
  }

  dispose(): void {
    InventoryItemInfo.startTimer();
    PlayerManager.Instance.Self.removeEventListener(PlayerPropertyEvent.PROPERTY_CHANGE, $m(this, "__onPlayerPropertyChange"));
    this._frame.removeEventListener(FrameEvent.RESPONSE, $m(this, "__frameEventHandler"));
    this._chargeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onChargeClick"));
    this._affirmContinuBt.removeEventListener(MouseEvent.CLICK, $m(this, "_clickContinuBt"));
    this._frame.dispose();
    this._frame = null;
    this.price = null;
    this._bg = null;
    this._chargeBtn = null;
    this._itemContainer = null;
    this._scrollPanel = null;
    this._equipList = null;
    this._costMoneyTxt = null;
    this._costGiftTxt = null;
    this._playerMoneyTxt = null;
    this._playerGiftTxt = null;
    this._currentCountTxt = null;
    this._affirmContinuBt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShopRechargeEquipView, "shop.view.ShopRechargeEquipView", {
  implements: [Disposeable],
  fields(this: ShopRechargeEquipView) {
    this.price ??= null;
    this._bg ??= null;
    this._frame ??= null;
    this._chargeBtn ??= null;
    this._itemContainer ??= null;
    this._scrollPanel ??= null;
    this._equipList ??= null;
    this._costMoneyTxt ??= null;
    this._costGiftTxt ??= null;
    this._playerMoneyTxt ??= null;
    this._playerGiftTxt ??= null;
    this._currentCountTxt ??= null;
    this._affirmContinuBt ??= null;
  },
});
