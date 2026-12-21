// Gerado de `ddt/view/goods/AddPricePanel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m } from "@ddt/flash/as3";
import { Frame } from "../../../com/pickgliss/ui/controls/Frame";
import { SelectedButtonGroup } from "../../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { BaseAlerFrame } from "../../../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import { ShopCarItemInfo } from "../../data/goods/ShopCarItemInfo";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../../manager/LanguageMgr";
import { ShopManager } from "../../manager/ShopManager";
import { Price } from "../../data/goods/Price";
import { Event } from "@ddt/flash/events/Event";
import { SoundManager } from "../../manager/SoundManager";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import { LayerManager } from "../../../com/pickgliss/ui/LayerManager";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { FrameEvent } from "../../../com/pickgliss/events/FrameEvent";
import { LeavePageManager } from "../../manager/LeavePageManager";
import { PlayerManager } from "../../manager/PlayerManager";
import { AlertManager } from "../../../com/pickgliss/ui/AlertManager";
import { EquipType } from "../../data/EquipType";
import { MessageTipManager } from "../../manager/MessageTipManager";
import { SocketManager } from "../../manager/SocketManager";
import type { FilterFrameText } from "../../../com/pickgliss/ui/text/FilterFrameText";
import type { TextButton } from "../../../com/pickgliss/ui/controls/TextButton";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedButton } from "../../../com/pickgliss/ui/controls/SelectedButton";
import type { ComboBox } from "../../../com/pickgliss/ui/controls/ComboBox";
import type { InventoryItemInfo } from "../../data/goods/InventoryItemInfo";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import type { VBox } from "../../../com/pickgliss/ui/controls/container/VBox";
import type { SelectedCheckButton } from "../../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { ShopItemInfo } from "../../data/goods/ShopItemInfo";

export class AddPricePanel extends Frame {
  declare _infoLabel: FilterFrameText;
  declare _payButton: TextButton;
  declare _cancelButton: TextButton;
  declare _leftLabel: Bitmap;
  declare _moneyButton: SelectedButton;
  declare _giftButton: SelectedButton;
  declare _radioGroup: SelectedButtonGroup;
  declare _payComBox: ComboBox;
  declare _isDress: boolean;
  declare _info: InventoryItemInfo;
  declare _blueTF: TextFormat;
  declare _yellowTF: TextFormat;
  declare _grayFilter: ColorMatrixFilter;
  declare _currentAlert: BaseAlerFrame;
  declare _currentPayType: number;
  declare _cartItemGroup: SelectedButtonGroup;
  declare _cartItemSelectVBox: VBox;
  declare _shopItems: any[];
  declare _currentShopItem: ShopCarItemInfo;

  static _instance: AddPricePanel = null;

  constructor() {
    super();
    if (AddPricePanel._instance != null) {
      return;
    }
    this.configUI();
  }

  static get Instance(): AddPricePanel {
    if (AddPricePanel._instance == null) {
      AddPricePanel._instance = ComponentFactory.Instance.creatCustomObject("ddt.view.goods.AddPricePanel");
    }
    return AddPricePanel._instance;
  }

  configUI(): void {
    var _loc1_: Bitmap = null;
    _loc1_ = null;
    _loc1_ = ComponentFactory.Instance.creatBitmap("asset.AddPricePanel.AddPricePanelBg");
    _loc1_.x = 25;
    _loc1_.y = 45;
    this.addToContent(_loc1_);
    this._grayFilter = ComponentFactory.Instance.model.getSet("grayFilter");
    this._blueTF = ComponentFactory.Instance.model.getSet("bagAndInfo.AddPrice.BlueTF");
    this._yellowTF = ComponentFactory.Instance.model.getSet("bagAndInfo.AddPrice.YellowTF");
    this.titleText = LanguageMgr.GetTranslation("AlertDialog.Info");
    this._moneyButton = ComponentFactory.Instance.creatComponentByStylename("AddPricePanel.RenewalDianJuan");
    this.addToContent(this._moneyButton);
    this._giftButton = ComponentFactory.Instance.creatComponentByStylename("AddPricePanel.RenewalGift");
    this.addToContent(this._giftButton);
    this._radioGroup = new SelectedButtonGroup();
    this._radioGroup.addSelectItem(this._moneyButton);
    this._radioGroup.addSelectItem(this._giftButton);
    this._radioGroup.selectIndex = 0;
    this._payButton = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.AddPrice.PayButton");
    this._payButton.text = LanguageMgr.GetTranslation("tank.view.common.AddPricePanel.xu");
    this.addToContent(this._payButton);
    this._cancelButton = ComponentFactory.Instance.creatComponentByStylename("bagAndInfo.AddPrice.CancelButton");
    this._cancelButton.text = LanguageMgr.GetTranslation("cancel");
    this.addToContent(this._cancelButton);
    this._cartItemGroup = new SelectedButtonGroup();
    this._cartItemSelectVBox = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemSelectVBox");
    this._cartItemSelectVBox.x = 183;
    this._cartItemSelectVBox.y = 110;
    this.addToContent(this._cartItemSelectVBox);
  }

  setInfo(param1: InventoryItemInfo, param2: boolean): void {
    this._info = param1;
    this._isDress = param2;
    this._shopItems = ShopManager.Instance.getShopRechargeItemByTemplateId(this._info.TemplateID);
    this._currentShopItem = null;
    var _loc3_: number = 0;
    while (_loc3_ < this._shopItems.length) {
      if (this._shopItems[_loc3_].getItemPrice(1).IsMoneyType) {
        this._currentShopItem = this.fillToShopCarInfo(this._shopItems[_loc3_]);
        this._currentPayType = Price.MONEY;
        break;
      }
      _loc3_++;
    }
    if (this._currentShopItem == null) {
      this._currentShopItem = this.fillToShopCarInfo(this._shopItems[0]);
    }
    this._radioGroup.selectIndex = 0;
    this.resetRadioBtn();
    this.cartItemSelectVBoxInit();
  }

  cartItemSelectVBoxInit(): void {
    var _loc2_: SelectedCheckButton = null;
    if (this._cartItemGroup) {
      this._cartItemGroup.removeEventListener(Event.CHANGE, $m(this, "__cartItemGroupChange"));
      this._cartItemGroup = null;
    }
    this._cartItemGroup = new SelectedButtonGroup();
    this._cartItemGroup.addEventListener(Event.CHANGE, $m(this, "__cartItemGroupChange"));
    this._cartItemSelectVBox.disposeAllChildren();
    var _loc1_: number = 1;
    while (_loc1_ < 4) {
      if (this._currentShopItem.getItemPrice(_loc1_).IsValid) {
        _loc2_ = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemSelectBtn");
        _loc2_.text = this._currentShopItem.getItemPrice(_loc1_).toString() + "/" + this._currentShopItem.getTimeToString(_loc1_);
        this._cartItemSelectVBox.addChild(_loc2_);
        this._cartItemGroup.addSelectItem(_loc2_);
      }
      _loc1_++;
    }
    this._cartItemGroup.selectIndex = this._cartItemSelectVBox.numChildren - 1;
  }

  __cartItemGroupChange(param1: Event): void {
    SoundManager.instance.play("008");
    this._currentShopItem.currentBuyType = this._cartItemGroup.selectIndex + 1;
  }

  fillToShopCarInfo(param1: ShopItemInfo): ShopCarItemInfo {
    if (!param1) {
      return null;
    }
    var _loc2_: ShopCarItemInfo = new ShopCarItemInfo(param1.GoodsID, param1.TemplateID, this._info.CategoryID);
    ObjectUtils.copyProperties(_loc2_, param1);
    return _loc2_;
  }

  resetRadioBtn(): void {
    this._moneyButton.enable = this._moneyButton.selected = false;
    this._moneyButton.filters = [this._grayFilter];
    this._giftButton.enable = this._giftButton.selected = false;
    this._giftButton.filters = [this._grayFilter];
    var _loc1_: number = 0;
    while (_loc1_ < this._shopItems.length) {
      if (!(this._shopItems[_loc1_].getItemPrice(1).IsMixed || this._shopItems[_loc1_].getItemPrice(2).IsMixed || this._shopItems[_loc1_].getItemPrice(3).IsMixed)) {
        if (this._shopItems[_loc1_].getItemPrice(1).IsMoneyType) {
          this._moneyButton.enable = true;
          this._moneyButton.filters = null;
        }
        else if (this._shopItems[_loc1_].getItemPrice(1).IsGiftType) {
          this._giftButton.enable = true;
          this._giftButton.filters = null;
        }
      }
      _loc1_++;
    }
    if (this._currentShopItem.getItemPrice(1).IsMoneyType) {
      this._moneyButton.selected = true;
    }
    else if (this._currentShopItem.getItemPrice(1).IsGiftType) {
      this._giftButton.selected = true;
    }
  }

  show(): void {
    this.addEvent();
    LayerManager.Instance.addToLayer(this, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
  }

  __onSelectRadioBtn(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (param1.currentTarget == this._moneyButton && this._currentPayType != Price.MONEY) {
      this.updateCurrentShopItem(Price.MONEY);
    }
    else if (param1.currentTarget == this._giftButton && this._currentPayType != Price.GIFT) {
      this.updateCurrentShopItem(Price.GIFT);
    }
    this.cartItemSelectVBoxInit();
  }

  updateCurrentShopItem(param1: number): void {
    param1 |= 0;
    this._currentPayType = param1;
    var _loc2_: number = 0;
    while (_loc2_ < this._shopItems.length) {
      if (this._shopItems[_loc2_].getItemPrice(1).PriceType == param1) {
        this._currentShopItem = this.fillToShopCarInfo(this._shopItems[_loc2_]);
        break;
      }
      _loc2_++;
    }
  }

  addEvent(): void {
    this._moneyButton.addEventListener(MouseEvent.CLICK, $m(this, "__onSelectRadioBtn"));
    this._giftButton.addEventListener(MouseEvent.CLICK, $m(this, "__onSelectRadioBtn"));
    this._cancelButton.addEventListener(MouseEvent.CLICK, $m(this, "__onCancelClick"));
    this._payButton.addEventListener(MouseEvent.CLICK, $m(this, "__onPay"));
    this.addEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  __response(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        this.close();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        this.__onPay(null);
    }
  }

  removeEvent(): void {
    this._moneyButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onSelectRadioBtn"));
    this._giftButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onSelectRadioBtn"));
    this._cancelButton.removeEventListener(MouseEvent.CLICK, $m(this, "__onCancelClick"));
    this._payButton.addEventListener(MouseEvent.CLICK, $m(this, "__onPay"));
    this.removeEventListener(FrameEvent.RESPONSE, $m(this, "__response"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    switch (param1.responseCode) {
      case FrameEvent.CANCEL_CLICK:
      case FrameEvent.CLOSE_CLICK:
      case FrameEvent.ESC_CLICK:
        if (this._currentAlert == _loc2_) {
          this._currentAlert = null;
        }
        _loc2_.dispose();
        break;
      case FrameEvent.ENTER_CLICK:
      case FrameEvent.SUBMIT_CLICK:
        if (this._currentAlert == _loc2_) {
          this._currentAlert = null;
        }
        LeavePageManager.leaveToFillPath();
        _loc2_.dispose();
    }
  }

  __onPay(param1: MouseEvent): void {
    var _loc2_: BaseAlerFrame = null;
    SoundManager.instance.play("008");
    if (this._currentShopItem.getItemPrice(this._cartItemGroup.selectIndex + 1).moneyValue > PlayerManager.Instance.Self.Money) {
      this._currentAlert = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.comon.lack"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, true, LayerManager.ALPHA_BLOCKGOUND);
      this._currentAlert.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    }
    else if (this._currentShopItem.getItemPrice(this._cartItemGroup.selectIndex + 1).giftValue > PlayerManager.Instance.Self.Gift) {
      AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("store.view.transfer.StoreIITransferBG.lijinbuzu"), LanguageMgr.GetTranslation("ok"), "", true, false, false, LayerManager.ALPHA_BLOCKGOUND);
    }
    else if (PlayerManager.Instance.Self.medal < this._currentShopItem.getItemPrice(this._cartItemGroup.selectIndex + 1).getOtherValue(EquipType.MEDAL)) {
      MessageTipManager.getInstance().show(LanguageMgr.GetTranslation("shop.view.madelLack"));
    }
    else {
      this.close();
      _loc2_ = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("AlertDialog.Info"), LanguageMgr.GetTranslation("tank.view.common.AddPricePanel.pay"), LanguageMgr.GetTranslation("ok"), LanguageMgr.GetTranslation("cancel"), true, true, false, LayerManager.ALPHA_BLOCKGOUND);
      _loc2_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onPayResponse"));
    }
  }

  __onPayResponse(param1: FrameEvent): void {
    SoundManager.instance.play("008");
    var _loc2_: BaseAlerFrame = $as(param1.currentTarget, BaseAlerFrame);
    _loc2_.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onPayResponse"));
    _loc2_.dispose();
    if (param1.responseCode == FrameEvent.ENTER_CLICK || param1.responseCode == FrameEvent.SUBMIT_CLICK) {
      this.doPay();
    }
  }

  __onCancelClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.close();
  }

  __onCloseClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.close();
    super.__onCloseClick(param1);
  }

  doPay(): void {
    var _loc1_: any[] = null;
    if (this._info) {
      _loc1_ = [];
      _loc1_.push([this._info.BagType, this._info.Place, this._currentShopItem.GoodsID, this._cartItemGroup.selectIndex + 1, this._isDress]);
      SocketManager.Instance.out.sendGoodsContinue(_loc1_);
      this.close();
    }
  }

  close(): void {
    this.removeEvent();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AddPricePanel, "ddt.view.goods.AddPricePanel", {
  fields(this: AddPricePanel) {
    this._infoLabel ??= null;
    this._payButton ??= null;
    this._cancelButton ??= null;
    this._leftLabel ??= null;
    this._moneyButton ??= null;
    this._giftButton ??= null;
    this._radioGroup ??= null;
    this._payComBox ??= null;
    this._isDress ??= false;
    this._info ??= null;
    this._blueTF ??= null;
    this._yellowTF ??= null;
    this._grayFilter ??= null;
    this._currentAlert ??= null;
    this._currentPayType ??= 0;
    this._cartItemGroup ??= null;
    this._cartItemSelectVBox ??= null;
    this._shopItems ??= null;
    this._currentShopItem ??= null;
  },
});
