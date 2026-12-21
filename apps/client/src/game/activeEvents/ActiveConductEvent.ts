// Gerado de `activeEvents/ActiveConductEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ActiveConductEvent extends Event {
  declare _data: any;

  static readonly ONLINK: string = "on_link";

  constructor(param1: string, param2: any, param3: boolean = false, param4: boolean = false) {
    var $pre__data: any = null;
    $pre__data = param2;
    super(...$pre(new.target, { "_data": $pre__data }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

}
$class(ActiveConductEvent, "activeEvents.ActiveConductEvent", {
  fields(this: ActiveConductEvent) {
    this._data ??= null;
  },
  describe: "v:_data:Object",
});
