// Gerado de `newChickenBox/data/NewChickenBoxGoodsTempInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class NewChickenBoxGoodsTempInfo extends InventoryItemInfo {
  declare Position: number;
  declare IsSelected: boolean;
  declare IsSeeded: boolean;
  declare info: ItemTemplateInfo;

  constructor() {
    super();
  }

}
$class(NewChickenBoxGoodsTempInfo, "newChickenBox.data.NewChickenBoxGoodsTempInfo", {
  fields(this: NewChickenBoxGoodsTempInfo) {
    this.Position ??= 0;
    this.IsSelected ??= false;
    this.IsSeeded ??= false;
    this.info ??= null;
  },
  describe: "v:Position:int;v:IsSelected:Boolean;v:IsSeeded:Boolean;v:info:ddt.data.goods::ItemTemplateInfo",
});
