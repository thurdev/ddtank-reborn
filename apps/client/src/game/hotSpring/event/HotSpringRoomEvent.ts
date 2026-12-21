// Gerado de `hotSpring/event/HotSpringRoomEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class HotSpringRoomEvent extends Event {
  declare data: any;

  static readonly ROOM_PLAYER_ADD: string = "roomPlayerAdd";
  static readonly ROOM_PLAYER_UPDATE: string = "roomPlayerUpdate";
  static readonly ROOM_PLAYER_REMOVE: string = "roomPlayerRemove";
  static readonly ROOM_PLAYER_UPDATE_ATTRIBUTE: string = "roomPlayerUpdateAttribute";

  constructor(param1: string, param2: any = null) {
    super(param1);
    $init(this);
    this.data = param2;
  }

}
$class(HotSpringRoomEvent, "hotSpring.event.HotSpringRoomEvent", {
  fields(this: HotSpringRoomEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
