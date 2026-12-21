// Gerado de `littleGame/events/ScheduleEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ScheduleEvent extends Event {
  declare _paras: any[];

  static readonly Complete: string = "complete";

  constructor(type: string, ...arg: any[]) {
    var $pre__paras: any[] = null;
    $pre__paras = arg;
    super(...$pre(new.target, { "_paras": $pre__paras }, [type]) as [any]);
    $init(this);
  }

  get paras(): any[] {
    return this._paras;
  }

}
$class(ScheduleEvent, "littleGame.events.ScheduleEvent", {
  fields(this: ScheduleEvent) {
    this._paras ??= null;
  },
  describe: "a:paras:Array:readonly",
});
