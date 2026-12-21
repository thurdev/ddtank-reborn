// Gerado de `giftSystem/GiftEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class GiftEvent extends Event {
  declare str: string;

  static readonly LOAD_RECORD_COMPLETE: string = "loadRecordComplete";
  static readonly SEND_GIFT_RETURN: string = "sendGiftReturn";
  static readonly REBACK_GIFT: string = "rebackGift";

  constructor(param1: string, param2: string = "") {
    super(param1);
    $init(this);
    this.str = param2;
  }

}
$class(GiftEvent, "giftSystem.GiftEvent", {
  fields(this: GiftEvent) {
    this.str ??= null;
  },
  describe: "v:str:String",
});
