// Gerado de `farm/view/compose/event/SelectComposeItemEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class SelectComposeItemEvent extends Event {
  declare data: any;

  static readonly ITEM_CLICK: string = "itemclick";
  static readonly COMPOSE_COUNT: string = "compose_count";
  static readonly KILLCROP_SHOW: string = "killcropshow";
  static readonly KILLCROP_CLICK: string = "killcropClick";
  static readonly KILLCROP_ICON: string = "killcropIcon";
  static readonly SELECT_FOOD: string = "selectFood";
  static readonly SELECT_SEED: string = "selectSeed";
  static readonly SELECT_FERTILIZER: string = "selectFertilizer";
  static readonly SELECT_ALL = "selectall";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false, param5: boolean = false) {
    var $pre_data: any = null;
    $pre_data = param2;
    super(...$pre(new.target, { "data": $pre_data }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

}
$class(SelectComposeItemEvent, "farm.view.compose.event.SelectComposeItemEvent", {
  fields(this: SelectComposeItemEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
