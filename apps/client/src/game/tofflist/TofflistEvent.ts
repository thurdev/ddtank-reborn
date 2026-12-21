// Gerado de `tofflist/TofflistEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class TofflistEvent extends Event {
  declare _info: any;

  static readonly TOFFLIST_DATA_CHANGER: string = "tofflistdatachange";
  static readonly CROSS_SEREVR_DATA_CHANGER: string = "crossServerTofflistDataChange";
  static readonly TOFFLIST_TOOL_BAR_SELECT: string = "tofflisttoolbarselect";
  static readonly TOFFLIST_TYPE_CHANGE: string = "tofflisttypechange";
  static readonly TOFFLIST_ITEM_SELECT: string = "tofflistitemselect";
  static readonly TOFFLIST_CURRENT_PLAYER: string = "tofflistcurrentplaye";
  static readonly TOFFLIST_INDIVIDUAL_GRADE_DAY: string = "individualGradeDay";
  static readonly TOFFLIST_INDIVIDUAL_GRADE_WEEK: string = "individualgradeWeek";
  static readonly TOFFLIST_INDIVIDUAL_GRADE_ACCUMULATE: string = "individualgradeweek";
  static readonly TOFFLIST_INDIVIDUAL_EXPLOIT_DAY: string = "individualexploitday";
  static readonly TOFFLIST_INDIVIDUAL_EXPLOIT_WEEK: string = "individualexploitweek";
  static readonly TOFFLIST_INDIVIDUAL_EXPLOIT_ACCUMULATE: string = "individualexploitaccumulate";
  static readonly TOFFLIST_INDIVIDUAL_CHARMVALUE_DAY: string = "individualcharmvalueday";
  static readonly TOFFLIST_INDIVIDUAL_CHARMVALUE_WEEK: string = "individualcharmvalueweek";
  static readonly TOFFLIST_INDIVIDUAL_CHARMVALUE_ACCUMULATE: string = "individualcharmvalueaccumulate";
  static readonly TOFFLIST_INDIVIDUAL_MATCHES_WEEK: string = "individualMatchesWeek";
  static readonly TOFFLIST_CONSORTIA_GRADE_ACCUMULATE: string = "consortiagradeaccumulate";
  static readonly TOFFLIST_CONSORTIA_ASSET_DAY: string = "consortiaassetday";
  static readonly TOFFLIST_CONSORTIA_ASSET_WEEK: string = "consortiaassetweek";
  static readonly TOFFLIST_CONSORTIA_ASSET_ACCUMULATE: string = "consortiaassetaccumulate";
  static readonly TOFFLIST_CONSORTIA_BATTLE_ACCUMULATE: string = "consortiaBattleAccumulate";
  static readonly TOFFLIST_CONSORTIA_EXPLOIT_DAY: string = "consortiaexploitday";
  static readonly TOFFLIST_CONSORTIA_EXPLOIT_WEEK: string = "consortiaexploitweek";
  static readonly TOFFLIST_CONSORTIA_EXPLOIT_ACCUMULATE: string = "consortiaexploitaccumulate";
  static readonly TOFFLIST_CONSORTIA_CHARMVALUE_DAY: string = "consortiacharmvalueday";
  static readonly TOFFLIST_CONSORTIA_CHARMVALUE_WEEK: string = "consortiacharmvalueweek";
  static readonly TOFFLIST_CONSORTIA_CHARMVALUE_ACCUMULATE: string = "consortiacharmvalueAccumulate";
  static readonly TOFFLIST_PERSONAL_BATTLE_ACCUMULATE: string = "personalBattleAccumulate";
  static readonly TOFFLIST_INDIVIDUAL_ACHIEVEMENTPOINT_DAY: string = "individualAchievementPointDay";
  static readonly TOFFLIST_INDIVIDUAL_ACHIEVEMENTPOINT_WEEK: string = "individualAchievementPointWeek";
  static readonly TOFFLIST_INDIVIDUAL_ACHIEVEMENTPOINT_ACCUMULATE: string = "individualAchievementPointAccumulate";
  static readonly TOFFLIST_CONSORTIA_ACHIEVEMENTPOINT_DAY: string = "consortiaAchievementPointDay";
  static readonly TOFFLIST_CONSORTIA_ACHIEVEMENTPOINT_WEEK: string = "consortiaAchievementPointWeek";
  static readonly TOFFLIST_CONSORTIA_ACHIEVEMENTPOINT_ACCUMULATE: string = "consortiaAchievementPointAccumulate";
  static readonly RANKINFO_READY: string = "rankInfo_ready";

  constructor(param1: string, param2: any = null, param3: boolean = false, param4: boolean = false) {
    super(param1, param3, param4);
    $init(this);
    this._info = param2;
  }

  get data(): any {
    return this._info;
  }

}
$class(TofflistEvent, "tofflist.TofflistEvent", {
  fields(this: TofflistEvent) {
    this._info ??= null;
  },
  describe: "a:data:Object:readonly",
});
