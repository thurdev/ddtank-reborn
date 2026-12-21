// Gerado de `chickActivation/event/ChickActivationEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $pre } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ChickActivationEvent extends Event {
  declare resultData: any;

  static readonly UPDATE_DATA: string = "updateData";
  static readonly CLICK_LEVELPACKS: string = "clickLevelPacks";
  static readonly GET_REWARD: string = "getReward";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false) {
    var $pre_resultData: any = null;
    $pre_resultData = param2;
    super(...$pre(new.target, { "resultData": $pre_resultData }, [param1, param3, param4]) as [any, any, any]);
    $init(this);
  }

}
$class(ChickActivationEvent, "chickActivation.event.ChickActivationEvent", {
  fields(this: ChickActivationEvent) {
    this.resultData ??= null;
  },
  describe: "v:resultData:Object",
});
