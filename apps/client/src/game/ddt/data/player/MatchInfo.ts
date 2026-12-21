// Gerado de `ddt/data/player/MatchInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";

export class MatchInfo {
  declare dailyScore: number;
  declare dailyWinCount: number;
  declare dailyGameCount: number;
  declare weeklyScore: number;
  declare weeklyGameCount: number;
  declare weeklyRanking: number;

  constructor() {
    $init(this);
  }

}
$class(MatchInfo, "ddt.data.player.MatchInfo", {
  fields(this: MatchInfo) {
    this.dailyScore ??= 0;
    this.dailyWinCount ??= 0;
    this.dailyGameCount ??= 0;
    this.weeklyScore ??= 0;
    this.weeklyGameCount ??= 0;
    this.weeklyRanking ??= 0;
  },
  describe: "v:dailyScore:int;v:dailyWinCount:int;v:dailyGameCount:int;v:weeklyScore:int;v:weeklyGameCount:int;v:weeklyRanking:int",
});
