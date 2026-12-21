// Gerado de `equipDebt/view/EquipAddMoneyItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { Event } from "@ddt/flash/events/Event";
import { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import { ShopManager } from "../../ddt/manager/ShopManager";
import { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import { LanguageMgr } from "../../ddt/manager/LanguageMgr";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { EquipCell } from "./EquipCell";
import type { TextField } from "@ddt/flash/text/TextField";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { MutipleImage } from "../../com/pickgliss/ui/image/MutipleImage";

export class EquipAddMoneyItem extends Sprite {
  declare CLOSE: string;
  declare CHANG: string;
  declare _bg: Bitmap;
  declare _cell: EquipCell;
  declare _nameText: TextField;
  declare _cartItemSelectVBox: VBox;
  declare _cartItemGroup: SelectedButtonGroup;
  declare _closeBtn: BaseButton;
  declare _goods: InventoryItemInfo;
  declare _pointBtn0: MutipleImage;
  declare _pointBtn1: MutipleImage;

  constructor() {
    super();
    $init(this);
    this.setViewOne();
    this.addEvent();
  }

  setViewOne(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.shop.CartItemBg");
    this._cell = ComponentFactory.Instance.creatCustomObject("equipDebt.view.EquipCell");
    this._nameText = ComponentFactory.Instance.creatComponentByStylename("equipDebt.view._nameText");
    this._cartItemSelectVBox = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemSelectVBox");
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemCloseBtn");
    this._pointBtn0 = ComponentFactory.Instance.creatComponentByStylename("equipDebt.ItemInfoBtn0");
    this._pointBtn1 = ComponentFactory.Instance.creatComponentByStylename("equipDebt.ItemInfoBtn1");
    this.addChild(this._bg);
    this.addChild(this._cell);
    this.addChild(this._nameText);
    this.addChild(this._cartItemSelectVBox);
    this.addChild(this._closeBtn);
    this.addChild(this._pointBtn0);
    this.addChild(this._pointBtn1);
    this._cartItemGroup = new SelectedButtonGroup();
  }

  addEvent(): void {
    this._pointBtn0.addEventListener(MouseEvent.CLICK, $m(this, "clickPointBtn0"));
    this._pointBtn1.addEventListener(MouseEvent.CLICK, $m(this, "clickPointBtn1"));
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "clickCloseBtn"));
  }

  removeEvent(): void {
    this._pointBtn0.removeEventListener(MouseEvent.CLICK, $m(this, "clickPointBtn0"));
    this._pointBtn1.removeEventListener(MouseEvent.CLICK, $m(this, "clickPointBtn1"));
    this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "clickCloseBtn"));
  }

  clickCloseBtn(param1: MouseEvent): void {
    this.dispatchEvent(new Event(this.CLOSE));
  }

  clickItemGroup(param1: MouseEvent): void {
    this.dispatchEvent(new Event(this.CHANG));
  }

  clickPointBtn0(param1: MouseEvent): void {
    this._pointBtn0.setFrame(2);
    this._pointBtn1.setFrame(1);
    this.updataItem(0);
  }

  clickPointBtn1(param1: MouseEvent): void {
    this._pointBtn0.setFrame(1);
    this._pointBtn1.setFrame(2);
    this.updataItem(1);
  }

  set info(param1: InventoryItemInfo) {
    var _loc2_: any[] = null;
    _loc2_ = null;
    var _loc4_: SelectedCheckButton = null;
    this._goods = param1;
    this._cell.info = param1;
    this._nameText.text = param1.Name;
    _loc2_ = ShopManager.Instance.getShopRechargeItemByTemplateId(param1.TemplateID);
    var _loc3_: number = 0;
    while (_loc3_ < 3) {
      _loc4_ = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemSelectBtn");
      _loc4_.text = (_loc2_[0] as ShopItemInfo).getItemPrice(_loc3_ + 1).moneyValue.toString() + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.stipple") + (_loc2_[0] as ShopItemInfo).getTimeToString(_loc3_ + 1);
      this._cartItemSelectVBox.addChild(_loc4_);
      this._cartItemGroup.addSelectItem(_loc4_);
      _loc3_++;
    }
    this._pointBtn0.visible = false;
    this._pointBtn1.visible = false;
    if (_loc2_[0] != null) {
      this._pointBtn0.visible = true;
    }
    if (_loc2_[1] != null) {
      this._pointBtn1.visible = true;
    }
    this.clickPointBtn0(new MouseEvent("*"));
    this._cartItemGroup.selectIndex = 0;
    this._cartItemSelectVBox.addEventListener(MouseEvent.CLICK, $m(this, "clickItemGroup"));
  }

  get info(): InventoryItemInfo {
    return this._goods;
  }

  getshopInfo(param1: number): ShopItemInfo {
    param1 |= 0;
    var _loc2_: any[] = null;
    _loc2_ = ShopManager.Instance.getShopRechargeItemByTemplateId(this._cell.info.TemplateID);
    return _loc2_[param1];
  }

  get shopID(): number {
    return this._cartItemGroup.selectIndex + 1;
  }

  updataItem(param1: number = 0): void {
    param1 |= 0;
    var _loc2_: any[] = null;
    _loc2_ = ShopManager.Instance.getShopRechargeItemByTemplateId(this._goods.TemplateID);
    var _loc3_: number = 0;
    while (_loc3_ < this._cartItemSelectVBox.numChildren) {
      (this._cartItemSelectVBox.getChildAt(_loc3_) as SelectedCheckButton).text = (_loc2_[param1] as ShopItemInfo).getItemPrice(_loc3_ + 1).moneyValue.toString() + LanguageMgr.GetTranslation("shop.ShopIIShoppingCarItem.stipple") + (_loc2_[param1] as ShopItemInfo).getTimeToString(_loc3_ + 1);
      _loc3_++;
    }
  }

  dispose(): void {
    if (this._cartItemSelectVBox) {
      this._cartItemSelectVBox.dispose();
    }
    if (this._bg) {
      this.removeChild(this._bg);
    }
    if (this._cell) {
      this._cell.dispose();
    }
    if (this._nameText) {
      this.removeChild(this._nameText);
    }
    this._cartItemSelectVBox = null;
    this._bg = null;
    this._cell = null;
    this._nameText = null;
    ObjectUtils.disposeAllChildren(this);
  }

}
$class(EquipAddMoneyItem, "equipDebt.view.EquipAddMoneyItem", {
  implements: [Disposeable],
  fields(this: EquipAddMoneyItem) {
    this.CLOSE = "close";
    this.CHANG = "chang";
    this._bg ??= null;
    this._cell ??= null;
    this._nameText ??= null;
    this._cartItemSelectVBox ??= null;
    this._cartItemGroup ??= null;
    this._closeBtn ??= null;
    this._goods ??= null;
    this._pointBtn0 ??= null;
    this._pointBtn1 ??= null;
  },
  describe: "c:CLOSE:String;c:CHANG:String;a:info:ddt.data.goods::InventoryItemInfo:readwrite;a:shopID:int:readonly",
});
