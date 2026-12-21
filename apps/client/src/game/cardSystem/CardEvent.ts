// Gerado de `cardSystem/CardEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class CardEvent extends Event {
  declare data: any;

  static readonly SETSPROP_INIT_COMPLETE: string = "setsPropIntComplete";
  static readonly PROPLIST_INIT_COMPLETE: string = "propListInitComplete";
  static readonly SETSSORTRULE_INIT_COMPLETE: string = "setsSortRuleInitComplete";
  static readonly SELECT_CARDS: string = "select_cards";

  constructor(param1: string, param2: any = null) {
    super(param1);
    $init(this);
    this.data = param2;
  }

}
$class(CardEvent, "cardSystem.CardEvent", {
  fields(this: CardEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
