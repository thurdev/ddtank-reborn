// Gerado de `gemstone/info/GemstListInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GemstListInfo {
  declare fightSpiritId: number;
  declare level: number;
  declare exp: number;
  declare place: number;
  declare pointXY: number;

  constructor() {
    $init(this);
  }

}
$class(GemstListInfo, "gemstone.info.GemstListInfo", {
  fields(this: GemstListInfo) {
    this.fightSpiritId ??= 0;
    this.level ??= 0;
    this.exp ??= 0;
    this.place ??= 0;
    this.pointXY ??= 0;
  },
  describe: "v:fightSpiritId:int;v:level:int;v:exp:int;v:place:int;v:pointXY:int",
});
