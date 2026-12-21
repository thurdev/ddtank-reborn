// Gerado de `academy/AcademyEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class AcademyEvent extends Event {
  static readonly ACADEMY_PLAYERINFO_ARRAY_CHANGE: string = "Academyplayerinfoarraychange";
  static readonly ACADEMY_MARRY_STATE_CHANGE: string = "Academymarrystatechange";
  static readonly SELECT_ACADEMY_ITEM: string = "selectclickitem";
  static readonly ACADEMY_UPDATE_LIST: string = "AcademyUpdateList";
  static readonly ACADEMY_UPDATE_BTN: string = "AcademyUpdateBtn";
  static readonly SELECTED_CHANGE: string = "selected_change";
  static readonly REGISTER_CHANGE: string = "registerChange";
  static readonly ACADEMY_PLAYER_CHANGE: string = "academyPlayerChange";

  constructor(param1: string) {
    super(param1);
    $init(this);
  }

}
$class(AcademyEvent, "academy.AcademyEvent");
