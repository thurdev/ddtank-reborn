// Gerado de `road7th/data/DictionaryEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class DictionaryEvent extends Event {
  declare data: any;

  static readonly ADD: string = "add";
  static readonly UPDATE: string = "update";
  static readonly REMOVE: string = "remove";
  static readonly CLEAR = "clear";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false) {
    var $pre_data: any = null;
    $pre_data = param2;
    super(...$pre(new.target, { "data": $pre_data }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

}
$class(DictionaryEvent, "road7th.data.DictionaryEvent", {
  fields(this: DictionaryEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
