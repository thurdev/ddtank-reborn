// Gerado de `store/view/strength/vo/ItemStrengthenGoodsInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";

export class ItemStrengthenGoodsInfo extends EventDispatcher {
  declare ID: number;
  declare CurrentEquip: number;
  declare Level: number;
  declare GainEquip: number;
  declare OriginalEquip: number;

  constructor() {
    super();
    $init(this);
  }

}
$class(ItemStrengthenGoodsInfo, "store.view.strength.vo.ItemStrengthenGoodsInfo", {
  fields(this: ItemStrengthenGoodsInfo) {
    this.ID ??= 0;
    this.CurrentEquip ??= 0;
    this.Level ??= 0;
    this.GainEquip ??= 0;
    this.OriginalEquip ??= 0;
  },
  describe: "v:ID:int;v:CurrentEquip:int;v:Level:int;v:GainEquip:int;v:OriginalEquip:int",
});
