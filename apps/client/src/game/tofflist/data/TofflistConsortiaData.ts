// Gerado de `tofflist/data/TofflistConsortiaData.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { TofflistPlayerInfo } from "./TofflistPlayerInfo";
import type { TofflistConsortiaInfo } from "./TofflistConsortiaInfo";

export class TofflistConsortiaData {
  declare _playerInfo: TofflistPlayerInfo;
  declare _consortiaInfo: TofflistConsortiaInfo;

  constructor() {
    $init(this);
  }

  set playerInfo(param1: TofflistPlayerInfo) {
    this._playerInfo = param1;
  }

  get playerInfo(): TofflistPlayerInfo {
    return this._playerInfo;
  }

  set consortiaInfo(param1: TofflistConsortiaInfo) {
    this._consortiaInfo = param1;
  }

  get consortiaInfo(): TofflistConsortiaInfo {
    return this._consortiaInfo;
  }

}
$class(TofflistConsortiaData, "tofflist.data.TofflistConsortiaData", {
  fields(this: TofflistConsortiaData) {
    this._playerInfo ??= null;
    this._consortiaInfo ??= null;
  },
  describe: "a:playerInfo:tofflist.data::TofflistPlayerInfo:readwrite;a:consortiaInfo:tofflist.data::TofflistConsortiaInfo:readwrite",
});
