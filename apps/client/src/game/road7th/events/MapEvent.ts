// Gerado de `road7th/events/MapEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class MapEvent extends Event {
  declare _params: any[];

  static readonly AddThing: string = "addThing";
  static readonly RemoveThing: string = "removeThing";
  static readonly Update: string = "update";

  constructor(type: string, ...arg: any[]) {
    var $pre__params: any[] = null;
    $pre__params = arg;
    super(...$pre(new.target, { "_params": $pre__params }, [type]) as [any]);
    $init(this);
  }

  get params(): any[] {
    return this._params;
  }

}
$class(MapEvent, "road7th.events.MapEvent", {
  fields(this: MapEvent) {
    this._params ??= null;
  },
  describe: "a:params:Array:readonly",
});
