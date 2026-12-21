// Gerado de `store/events/StoreDargEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class StoreDargEvent extends Event {
  declare sourceInfo: ItemTemplateInfo;

  static readonly START_DARG: string = "startDarg";
  static readonly STOP_DARG: string = "stopDarg";

  constructor(param1: ItemTemplateInfo, param2: string, param3: boolean = false, param4: boolean = false) {
    var $pre_sourceInfo: ItemTemplateInfo = null;
    $pre_sourceInfo = param1;
    super(...$pre(new.target, { "sourceInfo": $pre_sourceInfo }, [param2, param3, param4]) as [any, any, any]);
    $init(this);
  }

}
$class(StoreDargEvent, "store.events.StoreDargEvent", {
  fields(this: StoreDargEvent) {
    this.sourceInfo ??= null;
  },
  describe: "v:sourceInfo:ddt.data.goods::ItemTemplateInfo",
});
