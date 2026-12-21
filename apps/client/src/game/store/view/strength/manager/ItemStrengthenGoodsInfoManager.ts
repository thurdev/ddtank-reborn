// Gerado de `store/view/strength/manager/ItemStrengthenGoodsInfoManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { ItemStrengthenGoodsInfoAnalyzer } from "../analyzer/ItemStrengthenGoodsInfoAnalyzer";
import type { ItemStrengthenGoodsInfo } from "../vo/ItemStrengthenGoodsInfo";

export class ItemStrengthenGoodsInfoManager {
  static _lists: Dictionary = null;

  constructor() {
    $init(this);
  }

  static setup(param1: ItemStrengthenGoodsInfoAnalyzer): void {
    ItemStrengthenGoodsInfoManager._lists = param1.list;
  }

  static findItemStrengthenGoodsInfo(param1: number, param2: number): ItemStrengthenGoodsInfo {
    param1 |= 0; param2 |= 0;
    if (ItemStrengthenGoodsInfoManager._lists) {
      return ItemStrengthenGoodsInfoManager._lists.get(param1 + "," + param2);
    }
    return null;
  }

}
$class(ItemStrengthenGoodsInfoManager, "store.view.strength.manager.ItemStrengthenGoodsInfoManager");
