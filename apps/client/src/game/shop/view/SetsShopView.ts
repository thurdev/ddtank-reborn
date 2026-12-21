// Gerado de `shop/view/SetsShopView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { ShopCheckOutView } from "./ShopCheckOutView";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { SetsShopItem } from "./SetsShopItem";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import { BaglockedManager } from "../../baglocked/BaglockedManager";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../../ddt/manager/LeavePageManager";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { ShopCartItem } from "./ShopCartItem";
import type { MouseEvent } from "@ddt/flash/events/MouseEvent";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class SetsShopView extends ShopCheckOutView {
  declare _allCheckBox: SelectedCheckButton;
  declare _setsPrice: number;
  declare _selectedAll: boolean;
  declare _totalPrice: number;

  constructor() {
    super();
  }

  initialize(param1: any[]): void {
    this.init();
    this.initEvent();
    this.setList(param1);
    this._commodityPricesText3.text = "0";
    this._commodityPricesText2.text = "0";
    this._purchaseConfirmationBtn.visible = true;
  }

  init(): void {
    super.init();
    this._allCheckBox = ComponentFactory.Instance.creatComponentByStylename("SetsShopCheckBox");
    this._frame.addToContent(this._allCheckBox);
  }

  initEvent(): void {
    super.initEvent();
    this._allCheckBox.addEventListener(Event.SELECT, $m(this, "__allSelected"));
  }

  removeEvent(): void {
    super.removeEvent();
    this._allCheckBox.removeEventListener(Event.SELECT, $m(this, "__allSelected"));
  }

  __allSelected(param1: Event): void {
    var _loc2_: SetsShopItem = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    SoundManager.instance.play("008");
    if (this._allCheckBox.selected) {
      _loc3_ = 0;
      while (_loc3_ < this._cartList.numChildren) {
        _loc2_ = $as(this._cartList.getChildAt(_loc3_), SetsShopItem);
        if (_loc2_) {
          _loc2_.selected = true;
        }
        _loc3_++;
      }
    }
    else {
      _loc4_ = 0;
      while (_loc4_ < this._cartList.numChildren) {
        _loc2_ = $as(this._cartList.getChildAt(_loc4_), SetsShopItem);
        if (_loc2_) {
          _loc2_.selected = false;
        }
        _loc4_++;
      }
    }
    this.updateTxt();
  }

  addItemEvent(param1: ShopCartItem): void {
    super.addItemEvent(param1);
    param1.addEventListener(Event.SELECT, $m(this, "__itemSelectedChanged"));
  }

  __itemSelectedChanged(param1: Event): void {
    SoundManager.instance.play("008");
    this.updateTxt();
  }

  removeItemEvent(param1: ShopCartItem): void {
    super.removeItemEvent(param1);
    param1.removeEventListener(Event.SELECT, $m(this, "__itemSelectedChanged"));
  }

  drawFrame(): void {
    super.drawFrame();
    this._frame.titleText = LanguageMgr.GetTranslation("shop.SetsTitle");
  }

  drawItemCountField(): void {
    this._innerBg1 = ComponentFactory.Instance.creatBitmap("asset.shop.SetsListBack");
    this._frame.addToContent(this._innerBg1);
  }

  createShopItem(): ShopCartItem {
    return new SetsShopItem();
  }

  updateTxt(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    var _loc4_: SetsShopItem = null;
    this._totalPrice = 0;
    var _loc3_: number = 0;
    while (_loc3_ < this._cartList.numChildren) {
      _loc4_ = $as(this._cartList.getChildAt(_loc3_), SetsShopItem);
      if (_loc4_) {
        _loc2_++;
        if (_loc4_.selected) {
          this._totalPrice += _loc4_.shopItemInfo.AValue1;
          _loc1_++;
        }
      }
      _loc3_++;
    }
    if (_loc2_ > 0 && _loc1_ >= _loc2_) {
      this._commodityPricesText1.text = this._setsPrice.toString();
      this._totalPrice = this._setsPrice;
    }
    else if (_loc2_ > 0) {
      this._commodityPricesText1.text = this._totalPrice.toString();
    }
    if (_loc1_ > 0) {
      this._purchaseConfirmationBtn.enable = true;
    }
    else {
      this._purchaseConfirmationBtn.enable = false;
    }
  }

  __purchaseConfirmationBtnClick(param1: MouseEvent = null): void {
    var _loc2_: SetsShopItem = null;
    var _loc5_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (PlayerManager.Instance.Self.bagLocked) {
      BaglockedManager.Instance.show();
      return;
    }
    if (PlayerManager.Instance.Self.Money < this._totalPrice) {
      _loc5_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("poorNote"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), false, false, false, LayerManager.BLCAK_BLOCKGOUND);
      _loc5_.moveEnable = false;
      _loc5_.addEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
      return;
    }
    var _loc3_: any[] = [];
    var _loc4_: number = 0;
    while (_loc4_ < this._cartList.numChildren) {
      _loc2_ = $as(this._cartList.getChildAt(_loc4_), SetsShopItem);
      if (_loc2_ && _loc2_.selected) {
        _loc3_.push(_loc2_.shopItemInfo.GoodsID);
      }
      _loc4_++;
    }
    SocketManager.Instance.out.sendUseCard(-1, -1, _loc3_, 1);
    ObjectUtils.disposeObject(this);
  }

  __poorManResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__poorManResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    if (param1.responseCode == FrameEvent.SUBMIT_CLICK || param1.responseCode == FrameEvent.ENTER_CLICK) {
      LeavePageManager.leaveToFillPath();
    }
  }

}
$class(SetsShopView, "shop.view.SetsShopView", {
  fields(this: SetsShopView) {
    this._allCheckBox ??= null;
    this._setsPrice = 999;
    this._selectedAll = true;
    this._totalPrice ??= 0;
  },
});
