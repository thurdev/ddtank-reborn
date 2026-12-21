// Gerado de `store/events/UpdateItemEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class UpdateItemEvent extends Event {
  declare pos: number;
  declare item: InventoryItemInfo;

  static readonly UPDATEITEMEVENT: string = "updateItemEvent";

  constructor(param1: string, param2: number, param3: InventoryItemInfo, param4: boolean = false, param5: boolean = false) {
    param2 |= 0;
    super(param1, param4, param5);
    $init(this);
    this.pos = param2;
    this.item = param3;
  }

}
$class(UpdateItemEvent, "store.events.UpdateItemEvent", {
  fields(this: UpdateItemEvent) {
    this.pos ??= 0;
    this.item ??= null;
  },
  describe: "v:pos:int;v:item:ddt.data.goods::InventoryItemInfo",
});
