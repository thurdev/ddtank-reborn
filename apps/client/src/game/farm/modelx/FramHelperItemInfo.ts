// Gerado de `farm/modelx/FramHelperItemInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class FramHelperItemInfo {
  declare fieldIndex: number;
  declare seedID: number;
  declare fertilizerID: number;
  declare isAuto: boolean;

  constructor() {
    $init(this);
  }

}
$class(FramHelperItemInfo, "farm.modelx.FramHelperItemInfo", {
  fields(this: FramHelperItemInfo) {
    this.fieldIndex ??= 0;
    this.seedID ??= 0;
    this.fertilizerID ??= 0;
    this.isAuto ??= false;
  },
  describe: "v:fieldIndex:int;v:seedID:int;v:fertilizerID:int;v:isAuto:Boolean",
});
