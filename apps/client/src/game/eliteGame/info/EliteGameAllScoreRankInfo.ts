// Gerado de `eliteGame/info/EliteGameAllScoreRankInfo.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { EliteGameScroeRankInfo } from "./EliteGameScroeRankInfo";

export class EliteGameAllScoreRankInfo {
  declare lassUpdateTime: string;
  declare rank30_40: EliteGameScroeRankInfo[];
  declare rank41_50: EliteGameScroeRankInfo[];

  constructor() {
    $init(this);
    this.rank30_40 = [];
    this.rank41_50 = [];
  }

}
$class(EliteGameAllScoreRankInfo, "eliteGame.info.EliteGameAllScoreRankInfo", {
  fields(this: EliteGameAllScoreRankInfo) {
    this.lassUpdateTime ??= null;
    this.rank30_40 ??= null;
    this.rank41_50 ??= null;
  },
  describe: "v:lassUpdateTime:String;v:rank30_40:__AS3__.vec::Vector.<eliteGame.info::EliteGameScroeRankInfo>;v:rank41_50:__AS3__.vec::Vector.<eliteGame.info::EliteGameScroeRankInfo>",
});
