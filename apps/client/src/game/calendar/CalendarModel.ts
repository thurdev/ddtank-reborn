// Gerado de `calendar/CalendarModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { CalendarEvent } from "./CalendarEvent";
import type { ActiveEventsInfo } from "../activeEvents/data/ActiveEventsInfo";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export class CalendarModel extends EventDispatcher {
  declare _luckyNum: number;
  declare _myLuckyNum: number;
  declare _selectedActives: ActiveEventsInfo;
  declare _eventActives: any[];
  declare _signCount: number;
  declare _awardCounts: any[];
  declare _awards: any[];
  declare _today: Date;
  declare _dayLog: Dictionary;

  static readonly Current: number = 1;
  static readonly NewAward: number = 2;
  static readonly Received: number = 3;
  static readonly Calendar: number = 1;
  static readonly Activity: number = 2;
  static readonly MS_of_Day: number = 86400000;

  constructor(param1: Date, param2: number, param3: Dictionary, param4: any[], param5: any[], param6: any[]) {
    param2 |= 0;
    super();
    $init(this);
    this._today = param1;
    this._signCount = param2;
    this._dayLog = param3;
    this._awards = param4;
    this._awardCounts = param5;
    this._eventActives = param6;
    this._selectedActives = this._eventActives[0];
  }

  static getMonthMaxDay(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    switch (param1) {
      case 0:
        return 31;
      case 1:
        if (param2 % 4 == 0) {
          return 29;
        }
        return 28;
        break;
      case 2:
        return 31;
      case 3:
        return 30;
      case 4:
        return 31;
      case 5:
        return 30;
      case 6:
        return 31;
      case 7:
        return 31;
      case 8:
        return 30;
      case 9:
        return 31;
      case 10:
        return 30;
      case 11:
        return 31;
      default:
        return 0;
    }
  }

  get luckyNum(): number {
    return this._luckyNum;
  }

  set luckyNum(param1: number) {
    param1 |= 0;
    if (this._luckyNum == param1) {
      return;
    }
    this._luckyNum = param1;
    this.dispatchEvent(new CalendarEvent(CalendarEvent.LuckyNumChanged));
  }

  get myLuckyNum(): number {
    return this._myLuckyNum;
  }

  set myLuckyNum(param1: number) {
    param1 |= 0;
    if (this._myLuckyNum == param1) {
      return;
    }
    this._myLuckyNum = param1;
    this.dispatchEvent(new CalendarEvent(CalendarEvent.LuckyNumChanged));
  }

  get selectedActives(): ActiveEventsInfo {
    return this._selectedActives;
  }

  get eventActives(): any[] {
    return this._eventActives;
  }

  get signCount(): number {
    return this._signCount;
  }

  set signCount(param1: number) {
    param1 |= 0;
    if (this._signCount == param1) {
      return;
    }
    this._signCount = param1;
    this.dispatchEvent(new CalendarEvent(CalendarEvent.SignCountChanged));
  }

  get awardCounts(): any[] {
    return this._awardCounts;
  }

  get awards(): any[] {
    return this._awards;
  }

  get today(): Date {
    return this._today;
  }

  set today(param1: Date) {
    if (this._today == param1) {
      return;
    }
    this._today = param1;
    this.dispatchEvent(new CalendarEvent(CalendarEvent.TodayChanged));
  }

  get dayLog(): Dictionary {
    return this._dayLog;
  }

  set dayLog(param1: Dictionary) {
    if (this._dayLog == param1) {
      return;
    }
    this._dayLog = param1;
    this.dispatchEvent(new CalendarEvent(CalendarEvent.DayLogChanged));
  }

  hasSigned(param1: Date): boolean {
    return this._dayLog && param1.fullYear == this._today.fullYear && param1.month == this._today.month && this._dayLog.get(param1.date.toString()) == "True";
  }

  hasReceived(param1: number): boolean {
    param1 |= 0;
    if (param1 <= this._signCount) {
      return true;
    }
    return false;
  }

  dispose(): void {
  }

}
$class(CalendarModel, "calendar.CalendarModel", {
  implements: [Disposeable],
  fields(this: CalendarModel) {
    this._luckyNum ??= 0;
    this._myLuckyNum ??= 0;
    this._selectedActives ??= null;
    this._eventActives ??= null;
    this._signCount = 0;
    this._awardCounts ??= null;
    this._awards ??= null;
    this._today ??= null;
    this._dayLog ??= null;
  },
  describe: "a:luckyNum:int:readwrite;a:myLuckyNum:int:readwrite;a:selectedActives:activeEvents.data::ActiveEventsInfo:readonly;a:eventActives:Array:readonly;a:signCount:int:readwrite;a:awardCounts:Array:readonly;a:awards:Array:readonly;a:today:Date:readwrite;a:dayLog:flash.utils::Dictionary:readwrite",
});
