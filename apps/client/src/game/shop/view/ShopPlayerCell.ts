// Gerado de `shop/view/ShopPlayerCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { ShopCarItemInfo } from "../../ddt/data/goods/ShopCarItemInfo";
import { ShopEvent } from "../ShopEvent";
import { EquipType } from "../../ddt/data/EquipType";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import { PlayerManager } from "../../ddt/manager/PlayerManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class ShopPlayerCell extends BaseCell {
  declare _shopItemInfo: ShopCarItemInfo;

  constructor(param1: DisplayObject) {
    super(param1);
  }

  set shopItemInfo(param1: ShopCarItemInfo) {
    if (param1 == null) {
      super.info = null;
    }
    else {
      super.info = param1.TemplateInfo;
    }
    this._shopItemInfo = param1;
    this.locked = false;
    if ($is(param1, ShopCarItemInfo)) {
      this.setColor((param1 as ShopCarItemInfo).Color);
    }
    this.dispatchEvent(new ShopEvent(ShopEvent.ITEMINFO_CHANGE, null, null));
  }

  get shopItemInfo(): ShopCarItemInfo {
    return this._shopItemInfo;
  }

  setSkinColor(param1: string): void {
    var _loc2_: any[] = null;
    var _loc3_: string = null;
    if (this.shopItemInfo && EquipType.hasSkin(this.shopItemInfo.CategoryID)) {
      _loc2_ = this.shopItemInfo.Color.split("|");
      _loc3_ = "";
      if (_loc2_.length > 2) {
        _loc3_ = _loc2_[0] + "|" + param1 + "|" + _loc2_[2];
      }
      else {
        _loc3_ = _loc2_[0] + "|" + param1 + "|" + _loc2_[1];
      }
      this.shopItemInfo.Color = _loc3_;
      this.setColor(_loc3_);
    }
  }

  dispose(): void {
    if (this.locked) {
      if (this._info != null && $is(this._info, InventoryItemInfo)) {
        PlayerManager.Instance.Self.Bag.unlockItem($as(this._info, InventoryItemInfo));
      }
      this.locked = false;
    }
    this._shopItemInfo = null;
    super.dispose();
  }

}
$class(ShopPlayerCell, "shop.view.ShopPlayerCell", {
  fields(this: ShopPlayerCell) {
    this._shopItemInfo ??= null;
  },
  describe: "a:shopItemInfo:ddt.data.goods::ShopCarItemInfo:readwrite",
});
