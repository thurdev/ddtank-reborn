// Gerado de `shop/view/ShopRankingCellItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ISelectable } from "../../com/pickgliss/ui/controls/ISelectable";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShopItemCell } from "./ShopItemCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { Event } from "@ddt/flash/events/Event";
import { Price } from "../../ddt/data/goods/Price";
import { EquipType } from "../../ddt/data/EquipType";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { BaseButton } from "../../com/pickgliss/ui/controls/BaseButton";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { TimelineMax } from "../../com/greensock/TimelineMax";
import type { MovieClip } from "@ddt/flash/display/MovieClip";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShopRankingCellItem extends Sprite {
  declare _payPaneGivingBtn: BaseButton;
  declare _payPaneBuyBtn: BaseButton;
  declare _itemCellBtn: Sprite;
  declare _itemBg: ScaleFrameImage;
  declare _itemCell: ShopItemCell;
  declare _itemCountTxt: FilterFrameText;
  declare _itemNameTxt: FilterFrameText;
  declare _itemPriceTxt: FilterFrameText;
  declare _payType: ScaleFrameImage;
  declare _selected: boolean;
  declare _shopItemInfo: ShopItemInfo;
  declare _shopItemCellBg: Bitmap;
  declare _shopItemCellTypeBg: ScaleFrameImage;
  declare _timeline: TimelineMax;
  declare _isMouseOver: boolean;
  declare _lightMc: MovieClip;

  static readonly PAYTYPE_FREE: number = 1;
  static readonly PAYTYPE_GIFT: number = 3;
  static readonly PAYTYPE_MEDAL: number = 4;
  static readonly PAYTYPE_MONEY: number = 2;
  static readonly LIMIT_LABEL: number = 6;

  constructor() {
    super();
    $init(this);
    this.initContent();
  }

  get payPaneGivingBtn(): BaseButton {
    return this._payPaneGivingBtn;
  }

  get payPaneBuyBtn(): BaseButton {
    return this._payPaneBuyBtn;
  }

  get itemCellBtn(): Sprite {
    return this._itemCellBtn;
  }

  get itemBg(): ScaleFrameImage {
    return this._itemBg;
  }

  get itemCell(): ShopItemCell {
    return this._itemCell;
  }

  initContent(): void {
    this._itemBg = ComponentFactory.Instance.creatComponentByStylename("shop.RankingCellItemBg");
    this._payType = ComponentFactory.Instance.creatComponentByStylename("shop.GoodPayTypeLabel");
    this._payType.mouseChildren = false;
    this._payType.mouseEnabled = false;
    PositionUtils.setPos(this._payType, "shop.GoodPayTypeLabelPos");
    this._payPaneGivingBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PayPaneGivingBtn");
    PositionUtils.setPos(this._payPaneGivingBtn, "shop.PayPaneGivingBtnPos");
    this._payPaneBuyBtn = ComponentFactory.Instance.creatComponentByStylename("shop.PayPaneBuyBtn");
    PositionUtils.setPos(this._payPaneBuyBtn, "shop.PayPaneBuyBtnPos");
    this._itemNameTxt = ComponentFactory.Instance.creatComponentByStylename("shop.GoodItemName");
    PositionUtils.setPos(this._itemNameTxt, "shop.GoodItemNamePos");
    this._itemPriceTxt = ComponentFactory.Instance.creatComponentByStylename("shop.GoodItemPrice");
    PositionUtils.setPos(this._itemPriceTxt, "shop.GoodItemPricePos");
    this._itemCountTxt = ComponentFactory.Instance.creatComponentByStylename("shop.GoodItemCount");
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 75, 75);
    _loc1_.graphics.endFill();
    this._itemCell = $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
    this._itemCell.scaleY = 0.5;
    this._itemCell.scaleX = 0.5;
    this._itemCell.x = 4;
    this._itemCell.y = 2;
    this._itemCellBtn = new Sprite();
    this._itemCellBtn.buttonMode = true;
    this._itemCellBtn.addChild(this._itemCell);
    this._itemBg.setFrame(1);
    this._payType.setFrame(1);
    this.addChild(this._itemBg);
    this.addChild(this._payType);
    this.addChild(this._payPaneBuyBtn);
    this.addChild(this._itemNameTxt);
    this.addChild(this._itemPriceTxt);
    this.addChild(this._itemCellBtn);
    this.shopItemInfo = null;
  }

  get shopItemInfo(): ShopItemInfo {
    return this._shopItemInfo;
  }

  set shopItemInfo(param1: ShopItemInfo) {
    if (param1 == null) {
      this._shopItemInfo = null;
      this._itemCell.info = null;
    }
    else {
      this._itemCell.info = param1.TemplateInfo;
      if (this._shopItemInfo) {
        this._shopItemInfo.removeEventListener(Event.CHANGE, $m(this, "__updateShopItem"));
      }
      this._shopItemInfo = param1;
    }
    if (this._itemCell.info != null) {
      this._payType.visible = true;
      this._itemPriceTxt.visible = true;
      this._itemNameTxt.visible = true;
      this._itemCountTxt.visible = true;
      this._payPaneGivingBtn.visible = true;
      this._payPaneBuyBtn.visible = true;
      this._itemCellBtn.visible = true;
      if (this._itemCell.info.Name.toString().length > 13) {
        this._itemNameTxt.text = String(this._itemCell.info.Name).substr(0, 13) + "...";
      }
      else {
        this._itemNameTxt.text = String(this._itemCell.info.Name);
      }
      this.initPrice();
      this._shopItemInfo.addEventListener(Event.CHANGE, $m(this, "__updateShopItem"));
    }
    else {
      this._payType.visible = false;
      this._itemPriceTxt.visible = false;
      this._itemNameTxt.visible = false;
      this._itemCountTxt.visible = false;
      this._payPaneGivingBtn.visible = false;
      this._payPaneBuyBtn.visible = false;
      this._itemCellBtn.visible = false;
    }
    this.updateCount();
  }

  __updateShopItem(param1: Event): void {
    this.updateCount();
  }

  initPrice(): void {
    switch (this._shopItemInfo.getItemPrice(1).PriceType) {
      case Price.MONEY:
        this._payType.setFrame(ShopRankingCellItem.PAYTYPE_MONEY);
        this._itemPriceTxt.text = String(this._shopItemInfo.getItemPrice(1).moneyValue);
        break;
      case Price.GIFT:
        this._payType.setFrame(ShopRankingCellItem.PAYTYPE_GIFT);
        this._itemPriceTxt.text = String(this._shopItemInfo.getItemPrice(1).giftValue);
        break;
      case -5:
        this._payType.setFrame(ShopRankingCellItem.PAYTYPE_MEDAL);
        this._itemPriceTxt.text = String(this._shopItemInfo.getItemPrice(1).getOtherValue(EquipType.MEDAL));
    }
  }

  updateCount(): void {
    if (this._shopItemInfo) {
      if (this._shopItemInfo.Label && this._shopItemInfo.Label == ShopRankingCellItem.LIMIT_LABEL) {
        if (this._itemBg && this._itemCountTxt) {
          this._itemCountTxt.text = String(this._shopItemInfo.LimitCount);
        }
      }
      else if (this._itemBg && this._itemCountTxt) {
        this._itemCountTxt.visible = false;
        this._itemCountTxt.text = "0";
      }
    }
  }

  mouseOver(): void {
    if (!this._itemCell.info) {
      return;
    }
    this._isMouseOver = true;
  }

  setItemLight(param1: MovieClip): void {
    if (this._lightMc == param1 || !this._shopItemInfo) {
      return;
    }
    this._lightMc = param1;
    this._lightMc.mouseChildren = false;
    this._lightMc.mouseEnabled = false;
    this._lightMc.x = 3;
    this._lightMc.y = 2;
    this._lightMc.gotoAndPlay(1);
    this.addChild(this._lightMc);
  }

  mouseOut(): void {
    if (!this._shopItemInfo) {
      return;
    }
    this._isMouseOver = false;
    ObjectUtils.disposeObject(this._lightMc);
    this._lightMc = null;
  }

  asDisplayObject(): DisplayObject {
    return this;
  }

  set autoSelect(param1: boolean) {
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    if (this._selected == param1) {
      return;
    }
    this._selected = param1;
    this._itemBg.setFrame(!!this._selected ? int(int(2)) : int(int(this.checkType())));
  }

  checkType(): number {
    if (this._shopItemInfo) {
      return this._shopItemInfo.ShopID == 1 ? int(int(1)) : int(int(2));
    }
    return 1;
  }

  dispose(): void {
    if (this._shopItemInfo) {
      this._shopItemInfo.removeEventListener(Event.CHANGE, $m(this, "__updateShopItem"));
    }
    ObjectUtils.disposeAllChildren(this);
    ObjectUtils.disposeObject(this._lightMc);
    this._lightMc = null;
    ObjectUtils.disposeObject(this._itemCell);
    this._itemCell = null;
    this._itemBg = null;
    this._itemCountTxt = null;
    this._itemNameTxt = null;
    this._itemPriceTxt = null;
    this._payType = null;
    this._shopItemInfo = null;
    this._payPaneGivingBtn = null;
    this._payPaneBuyBtn = null;
  }

}
$class(ShopRankingCellItem, "shop.view.ShopRankingCellItem", {
  implements: [ISelectable, Disposeable],
  fields(this: ShopRankingCellItem) {
    this._payPaneGivingBtn ??= null;
    this._payPaneBuyBtn ??= null;
    this._itemCellBtn ??= null;
    this._itemBg ??= null;
    this._itemCell ??= null;
    this._itemCountTxt ??= null;
    this._itemNameTxt ??= null;
    this._itemPriceTxt ??= null;
    this._payType ??= null;
    this._selected ??= false;
    this._shopItemInfo ??= null;
    this._shopItemCellBg ??= null;
    this._shopItemCellTypeBg ??= null;
    this._timeline ??= null;
    this._isMouseOver ??= false;
    this._lightMc ??= null;
  },
  describe: "a:payPaneGivingBtn:com.pickgliss.ui.controls::BaseButton:readonly;a:payPaneBuyBtn:com.pickgliss.ui.controls::BaseButton:readonly;a:itemCellBtn:flash.display::Sprite:readonly;a:itemBg:com.pickgliss.ui.image::ScaleFrameImage:readonly;a:itemCell:shop.view::ShopItemCell:readonly;a:shopItemInfo:ddt.data.goods::ShopItemInfo:readwrite;a:autoSelect:Boolean:writeonly;a:selected:Boolean:readwrite",
});
