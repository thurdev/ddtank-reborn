// Gerado de `ddt/events/StartupEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class StartupEvent extends Event {
  static readonly CORE_LOAD_COMPLETE: string = "coreUILoadComplete";
  static readonly CORE_SETUP_COMPLETE: string = "coreSetupLoadComplete";
  static readonly ROLE_DATE_COMPLETE: string = "roleDataComplete";

  constructor(param1: string) {
    super(param1);
    $init(this);
  }

}
$class(StartupEvent, "ddt.events.StartupEvent");
