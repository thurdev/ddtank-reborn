// Gerado de `com/pickgliss/events/InteractiveEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class InteractiveEvent extends Event {
  declare ctrlKey: boolean;

  static readonly STATE_CHANGED: string = "stateChange";
  static readonly CLICK: string = "interactive_click";
  static readonly DOUBLE_CLICK: string = "interactive_double_click";

  constructor(param1: string) {
    super(param1);
    $init(this);
  }

}
$class(InteractiveEvent, "com.pickgliss.events.InteractiveEvent", {
  fields(this: InteractiveEvent) {
    this.ctrlKey ??= false;
  },
  describe: "v:ctrlKey:Boolean",
});
