// Gerado de `ddt/view/roulette/RouletteEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class RouletteEvent extends Event {
  declare _keyCount: number;

  static readonly ROULETTE_KEYCOUNT_UPDATE: string = "roulette_key_count_update";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

  set keyCount(param1: number) {
    param1 |= 0;
    this._keyCount = param1;
  }

  get keyCount(): number {
    return this._keyCount;
  }

}
$class(RouletteEvent, "ddt.view.roulette.RouletteEvent", {
  fields(this: RouletteEvent) {
    this._keyCount = 0;
  },
  describe: "a:keyCount:int:readwrite",
});
