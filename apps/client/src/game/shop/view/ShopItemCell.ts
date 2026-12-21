// Gerado de `shop/view/ShopItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { PositionUtils } from "../../ddt/utils/PositionUtils";
import type { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class ShopItemCell extends BaseCell {
  declare _shopItemInfo: ShopCarItemInfo;
  declare _cellSize: number;

  constructor(param1: DisplayObject, param2: ItemTemplateInfo = null, param3: boolean = true, param4: boolean = true) {
    super(param1, param2, param3, param4);
  }

  get shopItemInfo(): ShopCarItemInfo {
    return this._shopItemInfo;
  }

  set shopItemInfo(param1: ShopCarItemInfo) {
    this._shopItemInfo = param1;
  }

  set cellSize(param1: number) {
    param1 >>>= 0;
    this._cellSize = param1;
    this.updateSize(this._pic);
  }

  updateSize(param1: Sprite): void {
    var _loc2_: number = NaN;
    PositionUtils.setPos(param1, "shop.ItemCellStartPos");
    if (param1.height >= this._cellSize && this._cellSize >= param1.width || param1.height >= param1.width && param1.width >= this._cellSize || this._cellSize >= param1.height && param1.height >= param1.width) {
      _loc2_ = param1.height / this._cellSize;
    }
    else {
      _loc2_ = param1.width / this._cellSize;
    }
    param1.height /= _loc2_;
    param1.width /= _loc2_;
    param1.x += (this._cellSize - param1.width) / 2;
    param1.y += (this._cellSize - param1.height) / 2;
  }

  createLoading(): void {
    super.createLoading();
    this.updateSize(this._loadingasset);
  }

  dispose(): void {
    this._shopItemInfo = null;
    super.dispose();
  }

}
$class(ShopItemCell, "shop.view.ShopItemCell", {
  fields(this: ShopItemCell) {
    this._shopItemInfo ??= null;
    this._cellSize = 70;
  },
  describe: "a:shopItemInfo:ddt.data.goods::ShopCarItemInfo:readwrite;a:cellSize:uint:writeonly",
});
