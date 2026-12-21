// Gerado de `worldboss/event/WorldBossScenePlayerEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class WorldBossScenePlayerEvent extends Event {
  declare playerid: number;

  static readonly PLAYER_POS_CHANGE: string = "playerPosChange";
  static readonly PLAYER_MOVE_SPEED_CHANGE: string = "playerMoveSpeedChange";

  constructor(param1: string, param2: number) {
    param2 |= 0;
    var $pre_playerid: number = 0;
    $pre_playerid = param2;
    super(...$pre(new.target, { "playerid": $pre_playerid }, [param1]) as [any]);
    $init(this);
  }

}
$class(WorldBossScenePlayerEvent, "worldboss.event.WorldBossScenePlayerEvent", {
  fields(this: WorldBossScenePlayerEvent) {
    this.playerid ??= 0;
  },
  describe: "v:playerid:int",
});
