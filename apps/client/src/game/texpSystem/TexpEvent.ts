// Gerado de `texpSystem/TexpEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class TexpEvent extends Event {
  static readonly TEXP_HP: string = "texpHp";
  static readonly TEXP_ATT: string = "texpAtt";
  static readonly TEXP_DEF: string = "texpDef";
  static readonly TEXP_SPD: string = "texpSpd";
  static readonly TEXP_LUK: string = "texpLuk";

  constructor(param1: string) {
    super(param1);
    $init(this);
  }

}
$class(TexpEvent, "texpSystem.TexpEvent");
