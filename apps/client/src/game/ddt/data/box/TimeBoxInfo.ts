// Gerado de `ddt/data/box/TimeBoxInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class TimeBoxInfo {
  declare ID: number;
  declare Level: number;
  declare Condition: number;
  declare TemplateID: string;

  constructor() {
    $init(this);
  }

}
$class(TimeBoxInfo, "ddt.data.box.TimeBoxInfo", {
  fields(this: TimeBoxInfo) {
    this.ID ??= 0;
    this.Level ??= 0;
    this.Condition ??= 0;
    this.TemplateID ??= null;
  },
  describe: "v:ID:int;v:Level:int;v:Condition:int;v:TemplateID:String",
});
