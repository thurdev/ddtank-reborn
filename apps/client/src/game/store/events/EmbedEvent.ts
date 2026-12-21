// Gerado de `store/events/EmbedEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class EmbedEvent extends Event {
  declare _cellID: number;

  static readonly EMBED: string = "embed";

  constructor(param1: string, param2: number, param3: boolean = false, param4: boolean = false) {
    param2 |= 0;
    super(param1, param3, param4);
    $init(this);
    this._cellID = param2;
  }

  get CellID(): number {
    return this._cellID;
  }

}
$class(EmbedEvent, "store.events.EmbedEvent", {
  fields(this: EmbedEvent) {
    this._cellID ??= 0;
  },
  describe: "a:CellID:int:readonly",
});
