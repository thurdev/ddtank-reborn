// Gerado de `worldboss/event/WorldBossRoomEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class WorldBossRoomEvent extends Event {
  declare data: any;

  static readonly PLAYER_NAME_VISIBLE: string = "playerNameVisible";
  static readonly PLAYER_CHATBALL_VISIBLE: string = "playerChatBallVisible";
  static readonly ROOM_VALIDETIME_CHANGE: string = "valide time change";
  static readonly ROOM_CLOSE: string = "room close";
  static readonly ROOM_FIRE_ENABLE_CHANGE: string = "room fire enable change";
  static readonly SCENE_CHANGE: string = "scene change";
  static readonly ALLOW_ENTER: string = "can enter";
  static readonly BOSS_HP_UPDATA: string = "boss_hp_updata";
  static readonly FIGHT_OVER: string = "fight_over";
  static readonly READYFIGHT: string = "readyFight";
  static readonly STOPFIGHT: string = "stopFight";
  static readonly ENTERING_GAME: string = "enteringGame";
  static readonly ENTER_GAME_TIME_OUT: string = "enterGameTimeOut";
  static readonly GAME_INIT: string = "gameInit";
  static readonly WORLDBOSS_ROOM_FULL: string = "worldBossRoomFull";

  constructor(param1: string, param2: any = null) {
    var $pre_data: any = null;
    $pre_data = param2;
    super(...$pre(new.target, { "data": $pre_data }, [param1, undefined, undefined]) as [any, any, any]);
    $init(this);
  }

}
$class(WorldBossRoomEvent, "worldboss.event.WorldBossRoomEvent", {
  fields(this: WorldBossRoomEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
