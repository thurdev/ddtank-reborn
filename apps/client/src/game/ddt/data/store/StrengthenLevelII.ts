// Gerado de `ddt/data/store/StrengthenLevelII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class StrengthenLevelII {
  declare StrengthenLevel: number;
  declare Rock: number;
  declare Rock1: number;
  declare Rock2: number;
  declare Rock3: number;
  declare DamagePlusRate: number;
  declare DamagePlusMax: number;

  constructor() {
    $init(this);
  }

}
$class(StrengthenLevelII, "ddt.data.store.StrengthenLevelII", {
  fields(this: StrengthenLevelII) {
    this.StrengthenLevel ??= 0;
    this.Rock ??= 0;
    this.Rock1 ??= 0;
    this.Rock2 ??= 0;
    this.Rock3 ??= 0;
    this.DamagePlusRate ??= 0;
    this.DamagePlusMax ??= 0;
  },
  describe: "v:StrengthenLevel:int;v:Rock:int;v:Rock1:int;v:Rock2:int;v:Rock3:int;v:DamagePlusRate:int;v:DamagePlusMax:int",
});
