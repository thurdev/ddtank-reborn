// Gerado de `calendar/CalendarEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class CalendarEvent extends Event {
  static readonly SignCountChanged: string = "SignCountChanged";
  static readonly TodayChanged: string = "TodayChanged";
  static readonly DayLogChanged: string = "DayLogChanged";
  static readonly LuckyNumChanged: string = "LuckyNumChanged";

  constructor(param1: string, param2: boolean = false, param3: boolean = false) {
    super(param1, param2, param3);
    $init(this);
  }

}
$class(CalendarEvent, "calendar.CalendarEvent");
