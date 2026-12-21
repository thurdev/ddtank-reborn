// Gerado de `labyrinth/data/CleanOutInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class CleanOutInfo {
  declare FamRaidLevel: number;
  declare exp: number;
  declare TemplateIDs: any[];
  declare HardCurrency: number;

  constructor() {
    $init(this);
  }

}
$class(CleanOutInfo, "labyrinth.data.CleanOutInfo", {
  fields(this: CleanOutInfo) {
    this.FamRaidLevel ??= 0;
    this.exp ??= 0;
    this.TemplateIDs ??= null;
    this.HardCurrency ??= 0;
    this.TemplateIDs = [];
  },
  describe: "v:FamRaidLevel:int;v:exp:int;v:TemplateIDs:Array;v:HardCurrency:int",
});
