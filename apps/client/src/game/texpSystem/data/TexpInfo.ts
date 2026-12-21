// Gerado de `texpSystem/data/TexpInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class TexpInfo {
  declare type: number;
  declare lv: number;
  declare currExp: number;
  declare upExp: number;
  declare currEffect: number;
  declare upEffect: number;

  constructor() {
    $init(this);
  }

}
$class(TexpInfo, "texpSystem.data.TexpInfo", {
  fields(this: TexpInfo) {
    this.type ??= 0;
    this.lv ??= 0;
    this.currExp ??= 0;
    this.upExp ??= 0;
    this.currEffect ??= 0;
    this.upEffect ??= 0;
  },
  describe: "v:type:int;v:lv:int;v:currExp:int;v:upExp:int;v:currEffect:int;v:upEffect:int",
});
