// Gerado de `ddt/events/PhyobjEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class PhyobjEvent extends Event {
  declare action: string;

  static readonly CHANGE = "phyobjChange";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(PhyobjEvent.CHANGE, param2, param3);
    $init(this);
    this.action = param1;
  }

}
$class(PhyobjEvent, "ddt.events.PhyobjEvent", {
  fields(this: PhyobjEvent) {
    this.action ??= null;
  },
  describe: "v:action:String",
});
