// Gerado de `ddt/events/GameEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class GameEvent extends Event {
  declare data: any;

  static readonly WIND_CHANGED: string = "windChanged";
  static readonly TURN_CHANGED: string = "turnChanged";
  static readonly READY_CHANGED: string = "readyChanged";
  static readonly DungeonHelpVisibleChanged: string = "DungeonHelpVisibleChanged";
  static readonly UPDATE_SMALLMAPVIEW: string = "updateSmallMapView";
  static readonly EXPSHOWED: string = "expshowed";
  static readonly TRYAGAIN: string = "tryagain";
  static readonly GIVEUP: string = "giveup";
  static readonly TIMEOUT: string = "timeOut";
  static readonly MISSIONAGAIN: string = "missionAgain";
  static readonly UPDATE_NAMEPOS: string = "updatenamepos";

  constructor(param1: string, param2: any) {
    var $pre_data: any = undefined;
    $pre_data = param2;
    super(...$pre(new.target, { "data": $pre_data }, [param1]) as [any]);
    $init(this);
  }

}
$class(GameEvent, "ddt.events.GameEvent", {
  fields(this: GameEvent) {
    this.data ??= undefined;
  },
  describe: "v:data:*",
});
