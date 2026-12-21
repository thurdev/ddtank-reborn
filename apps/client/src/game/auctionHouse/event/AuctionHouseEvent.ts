// Gerado de `auctionHouse/event/AuctionHouseEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class AuctionHouseEvent extends Event {
  static readonly CHANGE_STATE: string = "changeState";
  static readonly GET_GOOD_CATEGORY: string = "getGoodCateGory";
  static readonly SELECT_STRIP: string = "selectStrip";
  static readonly DELET_AUCTION: string = "deleteAuction";
  static readonly ADD_AUCTION: string = "addAuction";
  static readonly UPDATE_PAGE: string = "updatePage";
  static readonly PRE_PAGE: string = "prePage";
  static readonly NEXT_PAGE: string = "nextPage";
  static readonly SORT_CHANGE: string = "sortChange";
  static readonly BROWSE_TYPE_CHANGE: string = "browseTypeChange";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

}
$class(AuctionHouseEvent, "auctionHouse.event.AuctionHouseEvent");
