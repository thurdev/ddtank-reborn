// Gerado de `shop/view/ShopRechargeEquipViewItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { ShopCartItem } from "./ShopCartItem";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Price } from "../../ddt/data/goods/Price";
import { Event } from "@ddt/flash/events/Event";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { ColorMatrixFilter } from "@ddt/flash/filters/ColorMatrixFilter";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class ShopRechargeEquipViewItem extends ShopCartItem {
  declare _moneyRadioBtn: SelectedCheckButton;
  declare _giftRadioBtn: SelectedCheckButton;
  declare _isDelete: boolean;
  declare _radioGroup: SelectedButtonGroup;
  declare _shopItems: any[];

  static readonly DELETE_ITEM: string = "deleteitem";
  static readonly CONDITION_CHANGE: string = "conditionchange";

  constructor() {
    super();
    this.init();
    this.initEventListener();
  }

  init(): void {
    this._radioGroup = new SelectedButtonGroup();
    this._moneyRadioBtn = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewItemMoneyRadioBtn");
    this._giftRadioBtn = ComponentFactory.Instance.creatComponentByStylename("shop.RechargeViewItemGiftRadioBtn");
    PositionUtils.setPos(this._itemName, "shop.RechargeViewItemNamePos");
    this._radioGroup.addSelectItem(this._moneyRadioBtn);
    this._radioGroup.addSelectItem(this._giftRadioBtn);
    this._radioGroup.selectIndex = 0;
    this.addChild(this._moneyRadioBtn);
    this.addChild(this._giftRadioBtn);
  }

  initEventListener(): void {
    this._moneyRadioBtn.addEventListener(MouseEvent.CLICK, $m(this, "__selectRadioBtn"));
    this._giftRadioBtn.addEventListener(MouseEvent.CLICK, $m(this, "__selectRadioBtn"));
  }

  set itemInfo(param1: InventoryItemInfo) {
    this._cell.info = param1;
    this._shopItems = ShopManager.Instance.getShopRechargeItemByTemplateId(param1.TemplateID);
    this._shopItemInfo = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._shopItems.length) {
      if (this._shopItems[_loc2_].getItemPrice(1).IsMoneyType) {
        this._shopItemInfo = this.fillToShopCarInfo(this._shopItems[_loc2_]);
        break;
      }
      _loc2_++;
    }
    if (this._shopItemInfo == null) {
      this._shopItemInfo = this.fillToShopCarInfo(this._shopItems[0]);
    }
    this.resetRadioBtn();
    this.cartItemSelectVBoxInit();
    this._cartItemGroup.selectIndex = this._cartItemSelectVBox.numChildren - 1;
    this._itemName.text = param1.Name;
  }

  __selectRadioBtn(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (param1.currentTarget == this._moneyRadioBtn) {
      this.updateCurrentShopItem(Price.MONEY);
    }
    else if (param1.currentTarget == this._giftRadioBtn) {
      this.updateCurrentShopItem(Price.GIFT);
    }
    this.cartItemSelectVBoxInit();
    this._cartItemGroup.selectIndex = this._cartItemSelectVBox.numChildren - 1;
    this.dispatchEvent(new Event(ShopRechargeEquipViewItem.CONDITION_CHANGE));
  }

  get currentShopItem(): ShopCarItemInfo {
    return this._shopItemInfo;
  }

  get isDelete(): boolean {
    return this._isDelete;
  }

  updateCurrentShopItem(param1: number): void {
    param1 |= 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._shopItems.length) {
      if (this._shopItems[_loc2_].getItemPrice(1).PriceType == param1) {
        this._shopItemInfo = this.fillToShopCarInfo(this._shopItems[_loc2_]);
        break;
      }
      _loc2_++;
    }
  }

  resetRadioBtn(): void {
    this._moneyRadioBtn.enable = this._moneyRadioBtn.selected = false;
    this._giftRadioBtn.enable = this._giftRadioBtn.selected = false;
    var _loc1_: number = 0;
    while (_loc1_ < this._shopItems.length) {
      if (this._shopItems[_loc1_].getItemPrice(1).IsMixed || this._shopItems[_loc1_].getItemPrice(2).IsMixed) {
        throw new Error("续费价格填错了！！！");
      }
      if (this._shopItems[_loc1_].getItemPrice(1).IsMoneyType) {
        this._moneyRadioBtn.enable = true;
      }
      else if (this._shopItems[_loc1_].getItemPrice(1).IsGiftType) {
        this._giftRadioBtn.enable = true;
      }
      _loc1_++;
    }
    if (this._shopItemInfo.getItemPrice(1).IsMoneyType) {
      this._moneyRadioBtn.selected = true;
    }
    else if (this._shopItemInfo.getItemPrice(1).IsGiftType) {
      this._giftRadioBtn.selected = true;
    }
  }

  __closeClick(param1: MouseEvent): void {
    var evt: MouseEvent = null;
    evt = param1;
    SoundManager.instance.play("008");
    this.filters = [new ColorMatrixFilter([0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0.3086, 0.6094, 0.082, 0, 0, 0, 0, 0, 1, 0])];
    this._isDelete = true;
    this.mouseChildren = false;
    evt.stopPropagation();
    const restore = (): void => {
      SoundManager.instance.play("008");
      this.mouseChildren = true;
      this._isDelete = false;
      this.filters = null;
      this.dispatchEvent(new Event(ShopRechargeEquipViewItem.CONDITION_CHANGE));
      this.removeEventListener(MouseEvent.CLICK, restore);
    };
    this.addEventListener(MouseEvent.CLICK, restore);
    this.dispatchEvent(new Event(ShopRechargeEquipViewItem.CONDITION_CHANGE));
  }

  fillToShopCarInfo(param1: ShopItemInfo): ShopCarItemInfo {
    if (!param1) {
      return null;
    }
    var _loc2_: ShopCarItemInfo = new ShopCarItemInfo(param1.GoodsID, param1.TemplateID, this._cell.info.CategoryID);
    ObjectUtils.copyProperties(_loc2_, param1);
    return _loc2_;
  }

  dispose(): void {
    super.dispose();
    this._moneyRadioBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__selectRadioBtn"));
    this._giftRadioBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__selectRadioBtn"));
    ObjectUtils.disposeAllChildren(this);
    this._moneyRadioBtn = null;
    this._giftRadioBtn = null;
    this._shopItems = null;
  }

}
$class(ShopRechargeEquipViewItem, "shop.view.ShopRechargeEquipViewItem", {
  implements: [Disposeable],
  fields(this: ShopRechargeEquipViewItem) {
    this._moneyRadioBtn ??= null;
    this._giftRadioBtn ??= null;
    this._isDelete = false;
    this._radioGroup ??= null;
    this._shopItems ??= null;
  },
  describe: "a:itemInfo:ddt.data.goods::InventoryItemInfo:writeonly;a:currentShopItem:ddt.data.goods::ShopCarItemInfo:readonly;a:isDelete:Boolean:readonly",
});
