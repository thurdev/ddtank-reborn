// Gerado de `road7th/events/LoaderEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class LoaderEvent extends Event {
  static readonly PROGRESS: string = "progress";
  static readonly COMPLETE = "complete";
  static readonly START: string = "start";
  static readonly ERROR: string = "error";

  constructor(type: string) {
    super(type, false, false);
    $init(this);
  }

}
$class(LoaderEvent, "road7th.events.LoaderEvent");
