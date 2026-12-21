// Gerado de `shop/view/ShopCartItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { SelectedButtonGroup } from "../../com/pickgliss/ui/controls/SelectedButtonGroup";
import { ShopPlayerCell } from "./ShopPlayerCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { VBox } from "../../com/pickgliss/ui/controls/container/VBox";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import type { TextFormat } from "@ddt/flash/text/TextFormat";
import type { SelectedCheckButton } from "../../com/pickgliss/ui/controls/SelectedCheckButton";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class ShopCartItem extends Sprite {
  declare _bg: Bitmap;
  declare _cartItemGroup: SelectedButtonGroup;
  declare _cartItemSelectVBox: VBox;
  declare _closeBtn: BaseButton;
  declare _itemName: FilterFrameText;
  declare _cell: ShopPlayerCell;
  declare _shopItemInfo: ShopCarItemInfo;
  declare _blueTF: TextFormat;
  declare _yellowTF: TextFormat;

  static readonly DELETE_ITEM: string = "deleteitem";
  static readonly CONDITION_CHANGE: string = "conditionchange";

  constructor() {
    super();
    $init(this);
    this.drawBackground();
    this.drawNameField();
    this.drawCellField();
    this._closeBtn = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemCloseBtn");
    this._cartItemSelectVBox = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemSelectVBox");
    this._cartItemGroup = new SelectedButtonGroup();
    this._blueTF = ComponentFactory.Instance.model.getSet("shop.ShopCartItemPriceBlueTF");
    this._yellowTF = ComponentFactory.Instance.model.getSet("shop.ShopCartItemPriceYellowTF");
    this.addChild(this._closeBtn);
    this.addChild(this._cartItemSelectVBox);
    this.initListener();
  }

  get closeBtn(): BaseButton {
    return this._closeBtn;
  }

  drawBackground(): void {
    this._bg = ComponentFactory.Instance.creatBitmap("asset.shop.CartItemBg");
    this.addChild(this._bg);
  }

  drawNameField(): void {
    this._itemName = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemName");
    this.addChild(this._itemName);
  }

  drawCellField(): void {
    this._cell = $as(CellFactory.instance.createShopCartItemCell(), ShopPlayerCell);
    PositionUtils.setPos(this._cell, "shop.CartItemCellPoint");
    this.addChild(this._cell);
  }

  initListener(): void {
    this._closeBtn.addEventListener(MouseEvent.CLICK, $m(this, "__closeClick"));
  }

  removeEvent(): void {
    if (this._closeBtn) {
      this._closeBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__closeClick"));
    }
  }

  __closeClick(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispatchEvent(new Event(ShopCartItem.DELETE_ITEM));
  }

  __cartItemGroupChange(param1: Event): void {
    SoundManager.instance.play("008");
    this._shopItemInfo.currentBuyType = this._cartItemGroup.selectIndex + 1;
    this.dispatchEvent(new Event(ShopCartItem.CONDITION_CHANGE));
  }

  set shopItemInfo(param1: ShopCarItemInfo) {
    if (this._shopItemInfo != param1) {
      this._cell.info = param1.TemplateInfo;
      this._shopItemInfo = param1;
      if (param1 == null) {
        this._itemName.text = "";
      }
      else {
        this._itemName.text = String(param1.TemplateInfo.Name);
        this.cartItemSelectVBoxInit();
      }
    }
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
      if (this._shopItemInfo.getItemPrice(_loc1_).IsValid) {
        _loc2_ = ComponentFactory.Instance.creatComponentByStylename("shop.CartItemSelectBtn");
        _loc2_.text = this._shopItemInfo.getItemPrice(_loc1_).toString() + "/" + this._shopItemInfo.getTimeToString(_loc1_);
        this._cartItemSelectVBox.addChild(_loc2_);
        this._cartItemGroup.addSelectItem(_loc2_);
      }
      _loc1_++;
    }
    this._cartItemGroup.selectIndex = this._shopItemInfo.currentBuyType - 1 < 1 ? int(int(0)) : int(int(this._shopItemInfo.currentBuyType - 1));
    if (this._cartItemSelectVBox.numChildren == 2) {
      this._cartItemSelectVBox.y = 18;
    }
    else if (this._cartItemSelectVBox.numChildren == 1) {
      this._cartItemSelectVBox.y = 33;
    }
  }

  get shopItemInfo(): ShopCarItemInfo {
    return this._shopItemInfo;
  }

  get info(): ItemTemplateInfo {
    return this._cell.info;
  }

  get TemplateID(): number {
    if (this._cell.info == null) {
      return -1;
    }
    return this._cell.info.TemplateID;
  }

  setColor(param1: any): void {
    this._cell.setColor(param1);
  }

  dispose(): void {
    this.removeEvent();
    ObjectUtils.disposeAllChildren(this);
    this._cartItemSelectVBox = null;
    this._cartItemGroup = null;
    this._bg = null;
    this._closeBtn = null;
    this._itemName = null;
    this._cell = null;
    this._shopItemInfo = null;
    this._blueTF = null;
    this._yellowTF = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(ShopCartItem, "shop.view.ShopCartItem", {
  implements: [Disposeable],
  fields(this: ShopCartItem) {
    this._bg ??= null;
    this._cartItemGroup ??= null;
    this._cartItemSelectVBox ??= null;
    this._closeBtn ??= null;
    this._itemName ??= null;
    this._cell ??= null;
    this._shopItemInfo ??= null;
    this._blueTF ??= null;
    this._yellowTF ??= null;
  },
  describe: "a:closeBtn:com.pickgliss.ui.controls::BaseButton:readonly;a:shopItemInfo:ddt.data.goods::ShopCarItemInfo:readwrite;a:info:ddt.data.goods::ItemTemplateInfo:readonly;a:TemplateID:int:readonly",
});
