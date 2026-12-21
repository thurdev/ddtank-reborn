// Gerado de `hotSpring/event/HotSpringRoomListEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class HotSpringRoomListEvent extends Event {
  declare data: any;

  static readonly ROOM_CREATE: string = "roomCreate";
  static readonly ROOM_LIST_UPDATE: string = "roomListUpdate";
  static readonly ROOM_REMOVE: string = "roomRemove";
  static readonly ROOM_ADD: string = "roomAdd";
  static readonly ROOM_UPDATE: string = "roomUpdate";
  static readonly ROOM_LIST_UPDATE_VIEW: string = "roomListUpdateView";

  constructor(param1: string, param2: any = null) {
    super(param1);
    $init(this);
    this.data = param2;
  }

}
$class(HotSpringRoomListEvent, "hotSpring.event.HotSpringRoomListEvent", {
  fields(this: HotSpringRoomListEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
