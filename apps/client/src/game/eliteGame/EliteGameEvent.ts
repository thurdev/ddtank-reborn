// Gerado de `eliteGame/EliteGameEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class EliteGameEvent extends Event {
  static readonly TOP_SIXTEEN_READY: string = "topSixteenDataReady";
  static readonly SELF_RANK_SCORE_READY: string = "selfRankScoreReady";
  static readonly ELITEGAME_STATE_CHANGE: string = "eliteGameStateChange";
  static readonly SCORERANK_DATAREADY: string = "scoreRankDataOK";
  static readonly READY_TIME_OVER: string = "readyTimeOver";

  constructor(param1: string) {
    super(param1);
    $init(this);
  }

}
$class(EliteGameEvent, "eliteGame.EliteGameEvent");
