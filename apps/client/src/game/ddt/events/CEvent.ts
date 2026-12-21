// Gerado de `ddt/events/CEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class CEvent extends Event {
  declare _data: any;

  static readonly HALL_PLAYER_ARRIVED: string = "hall_player_arrived";
  static readonly HALL_AREA_CLICKED: string = "hall_area_clicked";
  static readonly OPEN_VIEW: string = "openview";
  static readonly CLOSE_VIEW: string = "closeView";
  static readonly EQUIP_GHOST_RESULT: string = "equip_ghost_result";
  static readonly EQUIP_GHOST_RATIO: string = "equip_ghost_ratio";
  static readonly EQUIP_GHOST_STATE: string = "equip_ghost_state";
  static readonly EQUIP_GHOST_DATA: string = "equip_ghost_data";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false) {
    super(param1, param3, param4);
    $init(this);
    this._data = param2;
  }

  get data(): any {
    return this._data;
  }

}
$class(CEvent, "ddt.events.CEvent", {
  fields(this: CEvent) {
    this._data ??= null;
  },
  describe: "a:data:Object:readonly",
});
