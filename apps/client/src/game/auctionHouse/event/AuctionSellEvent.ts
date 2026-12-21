// Gerado de `auctionHouse/event/AuctionSellEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class AuctionSellEvent extends Event {
  declare _sellCount: number;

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

}
$class(AuctionSellEvent, "auctionHouse.event.AuctionSellEvent", {
  fields(this: AuctionSellEvent) {
    this._sellCount ??= 0;
  },
  describe: "a:sellCount:int:readonly",
});
