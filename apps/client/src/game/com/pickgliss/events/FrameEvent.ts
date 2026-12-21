// Gerado de `com/pickgliss/events/FrameEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class FrameEvent extends Event {
  declare responseCode: number;

  static readonly CANCEL_CLICK: number = 4;
  static readonly CLOSE_CLICK: number = 0;
  static readonly ENTER_CLICK: number = 2;
  static readonly ESC_CLICK: number = 1;
  static readonly RESPONSE: string = "response";
  static readonly SUBMIT_CLICK: number = 3;
  static readonly MINIMIZE_CLICK: number = 5;

  constructor(param1: number) {
    param1 |= 0;
    super(FrameEvent.RESPONSE);
    $init(this);
    this.responseCode = param1;
  }

}
$class(FrameEvent, "com.pickgliss.events.FrameEvent", {
  fields(this: FrameEvent) {
    this.responseCode = -1;
  },
  describe: "v:responseCode:int",
});
