// Gerado de `eliteGame/info/EliteGameScroeRankInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class EliteGameScroeRankInfo {
  declare rank: number;
  declare nickName: string;
  declare scroe: number;

  constructor() {
    $init(this);
  }

}
$class(EliteGameScroeRankInfo, "eliteGame.info.EliteGameScroeRankInfo", {
  fields(this: EliteGameScroeRankInfo) {
    this.rank ??= 0;
    this.nickName ??= null;
    this.scroe ??= 0;
  },
  describe: "v:rank:int;v:nickName:String;v:scroe:int",
});
