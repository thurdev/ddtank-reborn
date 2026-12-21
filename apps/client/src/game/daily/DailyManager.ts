// Gerado de `daily/DailyManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $statics } from "@ddt/flash/as3";
import { CalendarManager } from "../calendar/CalendarManager";
import type { DaylyGiveAnalyzer } from "../ddt/data/analyze/DaylyGiveAnalyzer";

export class DailyManager {
  static list: any[] = null;
  declare static list200: any[];
  declare static list201: any[];
  declare static list203: any[];
  declare static list205: any[];
  declare static list210: any[];
  static _instance: DailyManager = null;

  constructor() {
    $init(this);
  }

  static setupDailyInfo(param1: DaylyGiveAnalyzer): void {
    DailyManager.list = param1.list;
    CalendarManager.getInstance().setDailyInfo(param1);
  }

  static get Instance(): DailyManager {
    if (DailyManager._instance == null) {
      DailyManager._instance = new DailyManager();
    }
    return DailyManager._instance;
  }

  show(): void {
  }

}
$class(DailyManager, "daily.DailyManager");
$statics(DailyManager, ["list200","list201","list203","list205","list210"], () => {
  DailyManager.list200 = new Array();
  DailyManager.list201 = new Array();
  DailyManager.list203 = new Array();
  DailyManager.list205 = new Array();
  DailyManager.list210 = new Array();
});
