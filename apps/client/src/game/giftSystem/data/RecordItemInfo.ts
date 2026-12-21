// Gerado de `giftSystem/data/RecordItemInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { ShopManager } from "../../ddt/manager/ShopManager";
import type { ShopItemInfo } from "../../ddt/data/goods/ShopItemInfo";

export class RecordItemInfo {
  declare name: string;
  declare playerID: number;
  declare TemplateID: number;
  declare count: number;

  constructor() {
    $init(this);
  }

  get info(): ShopItemInfo {
    return ShopManager.Instance.getMoneyShopItemByTemplateIDForGiftSystem(this.TemplateID);
  }

}
$class(RecordItemInfo, "giftSystem.data.RecordItemInfo", {
  fields(this: RecordItemInfo) {
    this.name = "";
    this.playerID ??= 0;
    this.TemplateID = 0;
    this.count = 0;
  },
  describe: "v:name:String;v:playerID:int;v:TemplateID:int;v:count:int;a:info:ddt.data.goods::ShopItemInfo:readonly",
});
