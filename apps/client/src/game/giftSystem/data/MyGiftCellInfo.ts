// Gerado de `giftSystem/data/MyGiftCellInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ShopManager } from "../../ddt/manager/ShopManager";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class MyGiftCellInfo {
  declare amount: number;
  declare TemplateID: number;

  constructor() {
    $init(this);
  }

  get info(): ShopItemInfo {
    return ShopManager.Instance.getMoneyShopItemByTemplateIDForGiftSystem(this.TemplateID);
  }

}
$class(MyGiftCellInfo, "giftSystem.data.MyGiftCellInfo", {
  fields(this: MyGiftCellInfo) {
    this.amount = 0;
    this.TemplateID = 0;
  },
  describe: "v:amount:int;v:TemplateID:int;a:info:ddt.data.goods::ShopItemInfo:readonly",
});
