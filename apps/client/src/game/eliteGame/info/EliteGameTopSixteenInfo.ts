// Gerado de `eliteGame/info/EliteGameTopSixteenInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EliteGameTopSixteenInfo {
  declare rank: number;
  declare name: string;
  declare id: number;

  constructor() {
    $init(this);
  }

}
$class(EliteGameTopSixteenInfo, "eliteGame.info.EliteGameTopSixteenInfo", {
  fields(this: EliteGameTopSixteenInfo) {
    this.rank ??= 0;
    this.name ??= null;
    this.id ??= 0;
  },
  describe: "v:rank:int;v:name:String;v:id:int",
});
