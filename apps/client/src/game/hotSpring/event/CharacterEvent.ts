// Gerado de `hotSpring/event/CharacterEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class CharacterEvent extends Event {
  declare _object: any;

  static readonly MOVEMENT: string = "movement";
  static readonly ARRIVED_NEXT_STEP: string = "arrived next step";
  static readonly ACTION_CHANGE: string = "action change";

  constructor(param1: string, param2: any) {
    super(param1);
    $init(this);
    this._object = param2;
  }

}
$class(CharacterEvent, "hotSpring.event.CharacterEvent", {
  fields(this: CharacterEvent) {
    this._object ??= null;
  },
  describe: "v:_object:Object",
});
