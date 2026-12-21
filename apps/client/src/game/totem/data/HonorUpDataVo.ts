// Gerado de `totem/data/HonorUpDataVo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class HonorUpDataVo {
  declare index: number;
  declare money: number;
  declare honor: number;

  constructor() {
    $init(this);
  }

}
$class(HonorUpDataVo, "totem.data.HonorUpDataVo", {
  fields(this: HonorUpDataVo) {
    this.index ??= 0;
    this.money ??= 0;
    this.honor ??= 0;
  },
  describe: "v:index:int;v:money:int;v:honor:int",
});
