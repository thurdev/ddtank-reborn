// Gerado de `ddt/view/academyCommon/data/SimpleMessger.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class SimpleMessger {
  declare id: number;
  declare name: string;
  declare messger: string;
  declare type: number;

  static readonly ANSWER_MASTER: number = 0;
  static readonly ANSWER_APPRENTICE: number = 1;

  constructor(param1: number, param2: string, param3: string, param4: number) {
    param1 |= 0; param4 |= 0;
    $init(this);
    this.id = param1;
    this.name = param2;
    this.messger = param3;
    this.type = param4;
  }

}
$class(SimpleMessger, "ddt.view.academyCommon.data.SimpleMessger", {
  fields(this: SimpleMessger) {
    this.id ??= 0;
    this.name ??= null;
    this.messger ??= null;
    this.type ??= 0;
  },
  describe: "v:id:int;v:name:String;v:messger:String;v:type:int",
});
