// Gerado de `store/forge/wishBead/WishBeadEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";

export class WishBeadEvent extends Event {
  declare info: InventoryItemInfo;
  declare moveType: number;

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

}
$class(WishBeadEvent, "store.forge.wishBead.WishBeadEvent", {
  fields(this: WishBeadEvent) {
    this.info ??= null;
    this.moveType ??= 0;
  },
  describe: "v:info:ddt.data.goods::InventoryItemInfo;v:moveType:int",
});
