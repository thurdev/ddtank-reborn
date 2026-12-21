// Gerado de `ddt/events/SceneCharacterEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class SceneCharacterEvent extends Event {
  declare data: any;

  static readonly CHARACTER_MOVEMENT: string = "characterMovement";
  static readonly CHARACTER_ARRIVED_NEXT_STEP: string = "characterArrivedNextStep";
  static readonly CHARACTER_ACTION_CHANGE: string = "characterActionChange";
  static readonly CHARACTER_DIRECTION_CHANGE: string = "characterDirectionChange";

  constructor(param1: string, param2: any = null) {
    super(param1);
    $init(this);
    this.data = param2;
  }

}
$class(SceneCharacterEvent, "ddt.events.SceneCharacterEvent", {
  fields(this: SceneCharacterEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
