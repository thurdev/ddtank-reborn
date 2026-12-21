// Gerado de `store/events/StoreBagEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { InventoryItemInfo } from "../../ddt/data/goods/InventoryItemInfo";

export class StoreBagEvent extends Event {
  declare pos: number;
  declare data: InventoryItemInfo;

  static readonly BUYSYMBOL: string = "buySymbol";
  static readonly STRNGTH_TRAN: string = "strengthTran";
  static readonly REMOVE: string = "storeBagRemove";
  static readonly UPDATE: string = "update";
  static readonly AUTOLINK: string = "autoLink";

  constructor(param1: string, param2: number, param3: InventoryItemInfo, param4: boolean = false, param5: boolean = true) {
    param2 |= 0;
    super(param1, param4, undefined);
    $init(this);
    this.pos = param2;
    this.data = param3;
  }

}
$class(StoreBagEvent, "store.events.StoreBagEvent", {
  fields(this: StoreBagEvent) {
    this.pos ??= 0;
    this.data ??= null;
  },
  describe: "v:pos:int;v:data:ddt.data.goods::InventoryItemInfo",
});
