// Gerado de `consortion/view/selfConsortia/consortiaTask/ConsortiaTaskEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ConsortiaTaskEvent extends Event {
  declare value: number;

  static readonly GETCONSORTIATASKINFO: string = "getConsortiaTaskInfo";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

}
$class(ConsortiaTaskEvent, "consortion.view.selfConsortia.consortiaTask.ConsortiaTaskEvent", {
  fields(this: ConsortiaTaskEvent) {
    this.value ??= 0;
  },
  describe: "v:value:int",
});
