// Gerado de `ddt/data/box/GradeBoxInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class GradeBoxInfo {
  declare ID: number;
  declare Level: number;
  declare TemplateID: string;
  declare Condition: number;

  constructor() {
    $init(this);
  }

}
$class(GradeBoxInfo, "ddt.data.box.GradeBoxInfo", {
  fields(this: GradeBoxInfo) {
    this.ID ??= 0;
    this.Level ??= 0;
    this.TemplateID ??= null;
    this.Condition ??= 0;
  },
  describe: "v:ID:int;v:Level:int;v:TemplateID:String;v:Condition:int",
});
