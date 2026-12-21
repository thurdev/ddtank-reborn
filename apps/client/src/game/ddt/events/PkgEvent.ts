// Gerado de `ddt/events/PkgEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { CrazyTankSocketEvent } from "./CrazyTankSocketEvent";
import type { PackageIn } from "../../road7th/comm/PackageIn";

export class PkgEvent extends CrazyTankSocketEvent {
  constructor(param1: string, param2: PackageIn) {
    super(param1, param2);
  }

  static format(...rest: any[]): string {
    var _loc2_: number = 0;
    var _loc3_: any[] = [];
    _loc2_ = 0;
    while (_loc2_ < rest.length) {
      _loc3_.push(rest[_loc2_].toString(16));
      _loc2_++;
    }
    return _loc3_.join("+");
  }

}
$class(PkgEvent, "ddt.events.PkgEvent");
