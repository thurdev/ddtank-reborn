// Gerado de `civil/CivilEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class CivilEvent extends Event {
  declare data: any;

  static readonly CIVIL_PLAYERINFO_ARRAY_CHANGE: string = "civilplayerinfoarraychange";
  static readonly CIVIL_MARRY_STATE_CHANGE: string = "civilmarrystatechange";
  static readonly SELECT_CLICK_ITEM: string = "selectclickitem";
  static readonly CIVIL_UPDATE: string = "CivilUpdate";
  static readonly CIVIL_UPDATE_BTN: string = "CivilUpdateBtn";
  static readonly SELECTED_CHANGE: string = "selected_change";
  static readonly REGISTER_CHANGE: string = "register_change";

  constructor(param1: string, param2: any = null) {
    super(param1, param2);
    $init(this);
    this.data = param2;
  }

}
$class(CivilEvent, "civil.CivilEvent", {
  fields(this: CivilEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
