// Gerado de `lottery/events/LotteryEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class LotteryEvent extends Event {
  declare _paras: any[];

  static readonly CARD_SELECT: string = "cardSelect";
  static readonly CARD_CANCEL: string = "cardCancel";
  static readonly CARD_CANCEL_ALL: string = "cardCancelAll";

  constructor(param1: string, ...rest: any[]) {
    super(param1);
    $init(this);
    this._paras = rest;
  }

  get paras(): any[] {
    return this._paras;
  }

}
$class(LotteryEvent, "lottery.events.LotteryEvent", {
  fields(this: LotteryEvent) {
    this._paras ??= null;
  },
  describe: "a:paras:Array:readonly",
});
