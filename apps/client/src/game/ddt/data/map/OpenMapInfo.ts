// Gerado de `ddt/data/map/OpenMapInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class OpenMapInfo {
  declare maps: string[];
  declare serverID: number;

  constructor() {
    $init(this);
  }

}
$class(OpenMapInfo, "ddt.data.map.OpenMapInfo", {
  fields(this: OpenMapInfo) {
    this.maps ??= null;
    this.serverID ??= 0;
  },
  describe: "v:maps:Array;v:serverID:int",
});
