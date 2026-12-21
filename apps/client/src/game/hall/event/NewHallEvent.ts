// Gerado de `hall/event/NewHallEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class NewHallEvent extends Event {
  declare _data: any[];

  static readonly SHOWBUFFCONTROL: string = "showbuffcontrol";
  static readonly UPDATETITLE: string = "newhallupdatetitle";
  static readonly BTNCLICK: string = "newhallbtnclick";
  static readonly PLAYERSHOW: string = "newhallplayershow";
  static readonly UPDATETIPSINFO: string = "newhallsetplayertippos";
  static readonly CANCELEMAILSHINE: string = "cancelemailshine";
  static readonly SETSELFPLAYERPOS: string = "setselfplayerpos";
  static readonly SHOWPETS: string = "showPets";

  constructor(type: string, data: any[] = null) {
    super(type, undefined, undefined);
    $init(this);
    this._data = data;
  }

  get data(): any[] {
    return this._data;
  }

}
$class(NewHallEvent, "hall.event.NewHallEvent", {
  fields(this: NewHallEvent) {
    this._data ??= null;
  },
  describe: "a:data:Array:readonly",
});
