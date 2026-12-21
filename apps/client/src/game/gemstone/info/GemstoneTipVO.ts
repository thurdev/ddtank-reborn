// Gerado de `gemstone/info/GemstoneTipVO.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GemstoneTipVO {
  declare level: number;
  declare gemstoneType: number;
  declare increase: number;
  declare nextIncrease: number;

  constructor() {
    $init(this);
  }

}
$class(GemstoneTipVO, "gemstone.info.GemstoneTipVO", {
  fields(this: GemstoneTipVO) {
    this.level ??= 0;
    this.gemstoneType ??= 0;
    this.increase ??= 0;
    this.nextIncrease ??= 0;
  },
  describe: "v:level:int;v:gemstoneType:int;v:increase:int;v:nextIncrease:int",
});
