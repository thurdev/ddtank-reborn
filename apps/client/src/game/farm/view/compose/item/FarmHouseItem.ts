// Gerado de `farm/view/compose/item/FarmHouseItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import { ShopItemCell } from "../../../../shop/view/ShopItemCell";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { CellFactory } from "../../../../bagAndInfo/cell/CellFactory";
import { ObjectUtils } from "../../../../com/pickgliss/utils/ObjectUtils";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { InventoryItemInfo } from "../../../../ddt/data/goods/InventoryItemInfo";
import type { FilterFrameText } from "../../../../com/pickgliss/ui/text/FilterFrameText";

export class FarmHouseItem extends Sprite {
  declare _itemBg: DisplayObject;
  declare _itemCell: ShopItemCell;
  declare _index: number;
  declare _info: InventoryItemInfo;
  declare _count: FilterFrameText;

  static readonly HOUSE_ITEM_WIDTH: number = 72;

  constructor(param1: number = -1) {
    param1 |= 0;
    super();
    $init(this);
    this._index = param1;
    this.initContent();
  }

  initContent(): void {
    this._itemBg = ComponentFactory.Instance.creat("asset.farm.baseImage5");
    this.addChild(this._itemBg);
    var _loc1_: Sprite = new Sprite();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 62, 62);
    _loc1_.graphics.endFill();
    this._itemCell = $as(CellFactory.instance.createShopItemCell(_loc1_, null, true, true), ShopItemCell);
    this._itemCell.cellSize = 50;
    this.addChild(this._itemCell);
    this._count = ComponentFactory.Instance.creatComponentByStylename("farm.housepnl.count");
  }

  get info(): InventoryItemInfo {
    return this._info;
  }

  set info(param1: InventoryItemInfo) {
    if (this._info == param1) {
      return;
    }
    this._info = param1;
    this._itemCell.info = param1;
    if (this._info) {
      this._count.text = this._info.Count.toString();
      this.addChild(this._count);
    }
    else {
      this._count.text = "";
    }
  }

  dispose(): void {
    this._info = null;
    ObjectUtils.disposeObject(this._itemBg);
    this._itemBg = null;
    ObjectUtils.disposeObject(this._itemCell);
    this._itemCell = null;
    ObjectUtils.disposeAllChildren(this);
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FarmHouseItem, "farm.view.compose.item.FarmHouseItem", {
  implements: [Disposeable],
  fields(this: FarmHouseItem) {
    this._itemBg ??= null;
    this._itemCell ??= null;
    this._index ??= 0;
    this._info ??= null;
    this._count ??= null;
  },
  describe: "a:info:ddt.data.goods::InventoryItemInfo:readwrite",
});
