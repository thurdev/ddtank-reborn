// Gerado de `lanternriddles/event/LanternEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class LanternEvent extends Event {
  declare flag: boolean;
  declare Time: string;

  static readonly LANTERN_SELECT: string = "lanternSelect";
  static readonly LANTERN_SETTIME: string = "lanternSettime";

  constructor(param1: string, param2: string = "") {
    super(param1, undefined, undefined);
    $init(this);
    this.Time = param2;
  }

}
$class(LanternEvent, "lanternriddles.event.LanternEvent", {
  fields(this: LanternEvent) {
    this.flag ??= false;
    this.Time ??= null;
  },
  describe: "v:flag:Boolean;v:Time:String",
});
