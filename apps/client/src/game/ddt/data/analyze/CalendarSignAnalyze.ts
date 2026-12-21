// Gerado de `ddt/data/analyze/CalendarSignAnalyze.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, XML, int } from "@ddt/flash/as3";
import { DataAnalyzer } from "../../../com/pickgliss/loader/DataAnalyzer";
import { DateUtils } from "../../../road7th/utils/DateUtils";

export class CalendarSignAnalyze extends DataAnalyzer {
  declare _date: Date;
  declare _signCount: number;
  declare _dayLog: string;
  declare _luckyNum: number;
  declare _myLuckyNum: number;

  constructor(param1: Function) {
    super(param1);
  }

  get date(): Date {
    return this._date;
  }

  get signCount(): number {
    return this._signCount;
  }

  get dayLog(): string {
    return this._dayLog;
  }

  get luckyNum(): number {
    return this._luckyNum;
  }

  get myLuckyNum(): number {
    return this._myLuckyNum;
  }

  analyze(param1: any): void {
    var xml: XML = null;
    var date: Date = null;
    var data: any = param1;
    try {
      xml = new XML(data);
      if (xml.attribute("value").toString() == "true") {
        this._date = DateUtils.dealWithStringDate(String(xml.attribute("nowDate")));
        this._signCount = int(xml.child("DailyLogList").attribute("UserAwardLog"));
        this._dayLog = String(xml.child("DailyLogList").attribute("DayLog"));
        this._luckyNum = int(xml.attribute("luckyNum"));
        this._myLuckyNum = int(xml.attribute("myLuckyNum"));
        this.onAnalyzeComplete();
      }
      else {
        this.message = String(xml.attribute("message"));
        this.onAnalyzeError();
        this.onAnalyzeComplete();
      }
      return;
    } catch (e: any) {
      this.onAnalyzeError();
      this.onAnalyzeComplete();
      return;
    }
  }

}
$class(CalendarSignAnalyze, "ddt.data.analyze.CalendarSignAnalyze", {
  fields(this: CalendarSignAnalyze) {
    this._date ??= null;
    this._signCount ??= 0;
    this._dayLog ??= null;
    this._luckyNum = -1;
    this._myLuckyNum = -1;
  },
  describe: "a:date:Date:readonly;a:signCount:int:readonly;a:dayLog:String:readonly;a:luckyNum:int:readonly;a:myLuckyNum:int:readonly",
});
