// Gerado de `ddt/events/EffortEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";
import type { EffortInfo } from "../data/effort/EffortInfo";

export class EffortEvent extends Event {
  declare _info: EffortInfo;

  static readonly INIT = "init";
  static readonly CHANGED: string = "changed";
  static readonly LIST_CHANGED: string = "listChanged";
  static readonly TYPE_CHANGED: string = "typeChanged";
  static readonly ADD: string = "add";
  static readonly REMOVE: string = "remove";
  static readonly FINISH: string = "finish";

  constructor(param1: string, param2: EffortInfo = null) {
    var $pre__info: EffortInfo = null;
    $pre__info = param2;
    super(...$pre(new.target, { "_info": $pre__info }, [param1, false, false]) as [any, any, any]);
    $init(this);
  }

}
$class(EffortEvent, "ddt.events.EffortEvent", {
  fields(this: EffortEvent) {
    this._info ??= null;
  },
});
