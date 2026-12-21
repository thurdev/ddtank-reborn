// Gerado de `labyrinth/data/RankingInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class RankingInfo {
  declare PlayerRank: number;
  declare PlayerName: string;
  declare FamLevel: number;
  declare Fighting: number;

  constructor() {
    $init(this);
  }

}
$class(RankingInfo, "labyrinth.data.RankingInfo", {
  fields(this: RankingInfo) {
    this.PlayerRank ??= 0;
    this.PlayerName ??= null;
    this.FamLevel ??= 0;
    this.Fighting ??= 0;
  },
  describe: "v:PlayerRank:int;v:PlayerName:String;v:FamLevel:int;v:Fighting:int",
});
