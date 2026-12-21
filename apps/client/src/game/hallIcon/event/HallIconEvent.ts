// Gerado de `hallIcon/event/HallIconEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class HallIconEvent extends Event {
  declare data: any;

  static readonly UPDATE_LEFTICON_VIEW: string = "updateLeftIconView";
  static readonly UPDATE_RIGHTICON_VIEW: string = "updateRightIconView";
  static readonly UPDATE_BATCH_RIGHTICON_VIEW: string = "updateBatchRightIconView";
  static readonly CHECK_HALLICONEXPERIENCEOPEN: string = "checkHallIconExperienceOpen";

  constructor(type: string, $data: any = null, bubbles: boolean = false, cancelable: boolean = false) {
    super(type, bubbles, cancelable);
    $init(this);
    this.data = $data;
  }

}
$class(HallIconEvent, "hallIcon.event.HallIconEvent", {
  fields(this: HallIconEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
