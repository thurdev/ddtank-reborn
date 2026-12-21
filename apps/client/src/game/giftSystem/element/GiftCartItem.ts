// Gerado de `giftSystem/element/GiftCartItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ShopItemCell } from "../../shop/view/ShopItemCell";
import { ChooseNum } from "./ChooseNum";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../bagAndInfo/cell/CellFactory";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class GiftCartItem extends Sprite {
  declare _BG: Bitmap;
  declare _itemCell: ShopItemCell;
  declare _name: FilterFrameText;
  declare _info: ShopItemInfo;
  declare _chooseNum: ChooseNum;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    this._BG = ComponentFactory.Instance.creatBitmap("asset.shop.CartItem11");
    this._name = ComponentFactory.Instance.creatComponentByStylename("GiftCartItem.name");
    this._chooseNum = ComponentFactory.Instance.creatCustomObject("chooseNum");
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 48, 48);
    _loc1_.graphics.endFill();
    this._itemCell = $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
    this._itemCell.cellSize = 47;
    PositionUtils.setPos(this._itemCell, "GiftCartItem.cellPos");
    this.addChild(this._BG);
    this.addChild(this._itemCell);
    this.addChild(this._name);
    this.addChild(this._chooseNum);
  }

  get number(): number {
    return this._chooseNum.number;
  }

  set info(param1: ShopItemInfo) {
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    this.upView();
  }

  upView(): void {
    this._itemCell.info = this._info.TemplateInfo;
    this._name.text = this._info.TemplateInfo.Name;
  }

  initEvent(): void {
    this._chooseNum.addEventListener(ChooseNum.NUMBER_IS_CHANGE, $m(this, "__numberChange"));
  }

  __numberChange(param1: Event): void {
    this.dispatchEvent(new Event(ChooseNum.NUMBER_IS_CHANGE));
  }

  removeEvent(): void {
    this._chooseNum.removeEventListener(ChooseNum.NUMBER_IS_CHANGE, $m(this, "__numberChange"));
  }

  dispose(): void {
    this.removeEvent();
    if (this._BG) {
      ObjectUtils.disposeObject(this._BG);
    }
    this._BG = null;
    if (this._itemCell) {
      ObjectUtils.disposeObject(this._itemCell);
    }
    this._itemCell = null;
    if (this._name) {
      ObjectUtils.disposeObject(this._name);
    }
    this._name = null;
    if (this._chooseNum) {
      ObjectUtils.disposeObject(this._chooseNum);
    }
    this._chooseNum = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(GiftCartItem, "giftSystem.element.GiftCartItem", {
  implements: [Disposeable],
  fields(this: GiftCartItem) {
    this._BG ??= null;
    this._itemCell ??= null;
    this._name ??= null;
    this._info ??= null;
    this._chooseNum ??= null;
  },
  describe: "a:number:int:readonly;a:info:ddt.data.goods::ShopItemInfo:writeonly",
});
