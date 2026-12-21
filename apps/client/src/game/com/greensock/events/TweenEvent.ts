// Gerado de `com/greensock/events/TweenEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class TweenEvent extends Event {
  static readonly VERSION: number = 1.1;
  static readonly START: string = "start";
  static readonly UPDATE: string = "change";
  static readonly COMPLETE = "complete";
  static readonly REVERSE_COMPLETE: string = "reverseComplete";
  static readonly REPEAT: string = "repeat";
  static readonly INIT = "init";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

  clone(): Event {
    return new TweenEvent(this.type, this.bubbles, this.cancelable);
  }

}
$class(TweenEvent, "com.greensock.events.TweenEvent");
