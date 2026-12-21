// Gerado de `church/events/WeddingRoomEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class WeddingRoomEvent extends Event {
  declare data: any;

  static readonly PLAYER_NAME_VISIBLE: string = "playerNameVisible";
  static readonly PLAYER_CHATBALL_VISIBLE: string = "playerChatBallVisible";
  static readonly PLAYER_FIRE_VISIBLE: string = "playerFireVisible";
  static readonly ROOM_VALIDETIME_CHANGE: string = "valide time change";
  static readonly WEDDING_STATUS_CHANGE: string = "wedding status change";
  static readonly ROOM_FIRE_ENABLE_CHANGE: string = "room fire enable change";
  static readonly SCENE_CHANGE: string = "scene change";

  constructor(param1: string, param2: any = null) {
    var $pre_data: any = null;
    $pre_data = param2;
    super(...$pre(new.target, { "data": $pre_data }, [param1]) as [any]);
    $init(this);
  }

}
$class(WeddingRoomEvent, "church.events.WeddingRoomEvent", {
  fields(this: WeddingRoomEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
