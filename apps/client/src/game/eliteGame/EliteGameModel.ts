// Gerado de `eliteGame/EliteGameModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { EliteGameEvent } from "./EliteGameEvent";
import type { EliteGameAllScoreRankInfo } from "./info/EliteGameAllScoreRankInfo";
import type { EliteGameTopSixteenInfo } from "./info/EliteGameTopSixteenInfo";
import type { DictionaryData } from "../road7th/data/DictionaryData";

export class EliteGameModel extends EventDispatcher {
  declare selfRank: number;
  declare selfScore: number;
  declare _scoreRankInfo: EliteGameAllScoreRankInfo;
  declare topSixteen30_40: EliteGameTopSixteenInfo[];
  declare paarungRound30_40: DictionaryData;
  declare topSixteen41_50: EliteGameTopSixteenInfo[];
  declare paarungRound41_50: DictionaryData;

  constructor() {
    super();
    $init(this);
  }

  get scoreRankInfo(): EliteGameAllScoreRankInfo {
    return this._scoreRankInfo;
  }

  set scoreRankInfo(param1: EliteGameAllScoreRankInfo) {
    this._scoreRankInfo = param1;
    this.dispatchEvent(new EliteGameEvent(EliteGameEvent.SCORERANK_DATAREADY));
  }

}
$class(EliteGameModel, "eliteGame.EliteGameModel", {
  fields(this: EliteGameModel) {
    this.selfRank ??= 0;
    this.selfScore ??= 0;
    this._scoreRankInfo ??= null;
    this.topSixteen30_40 ??= null;
    this.paarungRound30_40 ??= null;
    this.topSixteen41_50 ??= null;
    this.paarungRound41_50 ??= null;
  },
  describe: "v:selfRank:int;v:selfScore:int;v:topSixteen30_40:__AS3__.vec::Vector.<eliteGame.info::EliteGameTopSixteenInfo>;v:paarungRound30_40:road7th.data::DictionaryData;v:topSixteen41_50:__AS3__.vec::Vector.<eliteGame.info::EliteGameTopSixteenInfo>;v:paarungRound41_50:road7th.data::DictionaryData;a:scoreRankInfo:eliteGame.info::EliteGameAllScoreRankInfo:readwrite",
});
