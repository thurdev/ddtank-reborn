// Gerado de `ddt/manager/DailyLeagueManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $is, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DailyLeagueAwardAnalyzer } from "../data/analyze/DailyLeagueAwardAnalyzer";
import { DailyLeagueLevelAnalyzer } from "../data/analyze/DailyLeagueLevelAnalyzer";
import { DailyLeagueLevelInfo } from "../data/DailyLeagueLevelInfo";
import type { DataAnalyzer } from "../../com/pickgliss/loader/DataAnalyzer";
import type { DailyLeagueAwardInfo } from "../data/DailyLeagueAwardInfo";

export class DailyLeagueManager extends EventDispatcher {
  declare _leagueLevelRank: any[];
  declare _leagueAwardList: any[];
  declare _lv1: number;
  declare _lv2: number;
  declare _scoreLv: number;

  static _instance: DailyLeagueManager = null;
  static readonly PLAYER_LEVEL: any[] = [[20, 29], [30, 39], [40, 49]];

  constructor() {
    super();
    $init(this);
  }

  static get Instance(): DailyLeagueManager {
    if (DailyLeagueManager._instance == null) {
      DailyLeagueManager._instance = new DailyLeagueManager();
    }
    return DailyLeagueManager._instance;
  }

  setup(_arg_1: DataAnalyzer): void {
    if ($is(_arg_1, DailyLeagueAwardAnalyzer)) {
      this._leagueAwardList = (_arg_1 as DailyLeagueAwardAnalyzer).list;
    }
    else if ($is(_arg_1, DailyLeagueLevelAnalyzer)) {
      this._leagueLevelRank = (_arg_1 as DailyLeagueLevelAnalyzer).list;
    }
  }

  getLeagueLevelByScore(_arg_1: number, _arg_2: boolean = false): DailyLeagueLevelInfo {
    _arg_1 = +_arg_1;
    var _local_4: number = 0;
    var _local_3: DailyLeagueLevelInfo = new DailyLeagueLevelInfo();
    if (_arg_2) {
      return this._leagueLevelRank[0];
    }
    while (_local_4 < this._leagueLevelRank.length) {
      if (this._leagueLevelRank[_local_4].Score > -1 && _arg_1 >= this._leagueLevelRank[_local_4].Score) {
        _local_3 = this._leagueLevelRank[_local_4];
      }
      _local_4++;
    }
    return _local_3;
  }

  filterLeagueAwardList(_arg_1: number, _arg_2: number): any[] {
    _arg_1 |= 0; _arg_2 |= 0;
    this._lv1 = int(DailyLeagueManager.PLAYER_LEVEL[_arg_1][0]);
    this._lv2 = int(DailyLeagueManager.PLAYER_LEVEL[_arg_1][1]);
    this._scoreLv = _arg_1 * 4 + (_arg_2 + 1);
    return this._leagueAwardList.filter($m(this, "filterLeagueAwardListCallback"));
  }

  filterLeagueAwardListCallback(_arg_1: DailyLeagueAwardInfo, _arg_2: number, _arg_3: any[]): boolean {
    _arg_2 |= 0;
    if (_arg_1.Level >= this._lv1 && _arg_1.Level <= this._lv2 && _arg_1.Class == this._scoreLv) {
      return true;
    }
    return false;
  }

}
$class(DailyLeagueManager, "ddt.manager.DailyLeagueManager", {
  fields(this: DailyLeagueManager) {
    this._leagueLevelRank ??= null;
    this._leagueAwardList ??= null;
    this._lv1 ??= 0;
    this._lv2 ??= 0;
    this._scoreLv ??= 0;
  },
});
