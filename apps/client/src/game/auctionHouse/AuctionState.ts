// Gerado de `auctionHouse/AuctionState.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class AuctionState {
  static readonly BROWSE: string = "browse";
  static readonly BUY: string = "buy";
  static readonly SELL: string = "sell";
  static CURRENTSTATE: string = "browse";

  constructor() {
    $init(this);
  }

}
$class(AuctionState, "auctionHouse.AuctionState");
