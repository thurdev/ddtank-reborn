// Gerado de `consortion/event/ConsortionEvent.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Event } from "@ddt/flash/events/Event";

export class ConsortionEvent extends Event {
  declare data: any;

  static readonly CONSORTIONLIST_IS_CHANGE: string = "consortionListIsChange";
  static readonly MY_APPLY_LIST_IS_CHANGE: string = "myApplyListIsChange";
  static readonly INVENT_LIST_IS_CHANGE: string = "inventListIsChange";
  static readonly LEVEL_UP_RULE_CHANGE: string = "levelUpRuleChange";
  static readonly EVENT_LIST_CHANGE: string = "eventListChange";
  static readonly USE_CONDITION_CHANGE: string = "useConditionChange";
  static readonly DUTY_LIST_CHANGE: string = "dutyListChange";
  static readonly POLL_LIST_CHANGE: string = "pollListChange";
  static readonly SKILL_LIST_CHANGE: string = "skillListChange";
  static readonly SKILL_STATE_CHANGE: string = "skillStateChange";
  static readonly MEMBERLIST_COMPLETE: string = "memberListLoadComplete";
  static readonly MEMBER_ADD: string = "addMember";
  static readonly MEMBER_REMOVE: string = "removeMember";
  static readonly MEMBER_UPDATA: string = "memberUpdata";
  static readonly CONSORTION_STATE_CHANGE: string = "consortionStateChange";
  static readonly CLUB_ITEM_SELECTED: string = "ClubItemSelected";

  constructor(param1: string, param2: any = null) {
    super(param1);
    $init(this);
    this.data = param2;
  }

}
$class(ConsortionEvent, "consortion.event.ConsortionEvent", {
  fields(this: ConsortionEvent) {
    this.data ??= null;
  },
  describe: "v:data:Object",
});
