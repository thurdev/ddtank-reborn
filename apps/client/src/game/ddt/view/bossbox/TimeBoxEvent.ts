// Gerado de `ddt/view/bossbox/TimeBoxEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class TimeBoxEvent extends Event {
  declare delaySumTime: number;
  declare boxButtonShowType: number;

  static readonly UPDATETIMECOUNT: string = "updateTimeCount";
  static readonly UPDATESMALLBOXBUTTONSTATE: string = "update_smallBoxButton_state";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

}
$class(TimeBoxEvent, "ddt.view.bossbox.TimeBoxEvent", {
  fields(this: TimeBoxEvent) {
    this.delaySumTime = 0;
    this.boxButtonShowType = 0;
  },
  describe: "v:delaySumTime:int;v:boxButtonShowType:int",
});
