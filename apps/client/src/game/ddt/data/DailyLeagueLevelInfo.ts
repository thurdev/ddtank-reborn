// Gerado de `ddt/data/DailyLeagueLevelInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class DailyLeagueLevelInfo {
  declare Score: number;
  declare Name: string;
  declare Level: number;

  constructor() {
    $init(this);
    this.Name = "";
    this.Level = 1;
  }

}
$class(DailyLeagueLevelInfo, "ddt.data.DailyLeagueLevelInfo", {
  fields(this: DailyLeagueLevelInfo) {
    this.Score ??= NaN;
    this.Name ??= null;
    this.Level ??= 0;
  },
  describe: "v:Score:Number;v:Name:String;v:Level:int",
});
