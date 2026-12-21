// Gerado de `store/view/fusion/FusionSelectEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { InventoryItemInfo } from "../../../ddt/data/goods/InventoryItemInfo";

export class FusionSelectEvent extends Event {
  declare _sellCount: number;
  declare _info: InventoryItemInfo;
  declare index: number;

  static readonly SELL: string = "sell";
  static readonly NOTSELL: string = "notsell";

  constructor(param1: string, param2: number = 0, param3: boolean = false, param4: boolean = false) {
    param2 |= 0;
    var $pre__sellCount: number = 0;
    $pre__sellCount = param2;
    super(...$pre(new.target, { "_sellCount": $pre__sellCount }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

  get sellCount(): number {
    return this._sellCount;
  }

  get info(): InventoryItemInfo {
    return this._info;
  }

  set info(param1: InventoryItemInfo) {
    this._info = param1;
  }

}
$class(FusionSelectEvent, "store.view.fusion.FusionSelectEvent", {
  fields(this: FusionSelectEvent) {
    this._sellCount ??= 0;
    this._info ??= null;
    this.index ??= 0;
  },
  describe: "v:index:int;a:sellCount:int:readonly;a:info:ddt.data.goods::InventoryItemInfo:readwrite",
});
