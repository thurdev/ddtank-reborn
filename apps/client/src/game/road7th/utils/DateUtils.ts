// Gerado de `road7th/utils/DateUtils.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, int } from "@ddt/flash/as3";

export class DateUtils {
  constructor() {
    $init(this);
  }

  static getDateByStr(param1: string): Date {
    var _loc2_: any[] = null;
    var _loc3_: any[] = null;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    var _loc7_: any[] = null;
    var _loc8_: number = 0;
    var _loc9_: number = 0;
    var _loc10_: number = 0;
    if (param1) {
      _loc2_ = param1.split(" ");
      if (_loc2_[0].indexOf("/") > 0) {
        _loc3_ = _loc2_[0].split("/");
        _loc4_ = int(_loc3_[2]);
        _loc5_ = int(_loc3_[0] - 1);
        _loc6_ = int(_loc3_[1]);
      }
      else {
        _loc3_ = _loc2_[0].split("-");
        _loc4_ = int(_loc3_[0]);
        _loc5_ = int(_loc3_[1] - 1);
        _loc6_ = int(_loc3_[2]);
      }
      _loc7_ = _loc2_[1].split(":");
      _loc8_ = int(_loc7_[0]);
      _loc9_ = int(_loc7_[1]);
      _loc10_ = int(_loc7_[2]);
      return new Date(_loc4_, _loc5_, _loc6_, _loc8_, _loc9_, _loc10_);
    }
    return new Date(0);
  }

  static getHourDifference(param1: number, param2: number): number {
    param1 = +param1; param2 = +param2;
    return int(Math.floor((param2 - param1) / 3600000));
  }

  static getDays(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    var _loc3_: Date = new Date(param1, param2);
    return int(_loc3_.getUTCDate());
  }

  static decodeDated(param1: string): Date {
    var _loc2_: any[] = param1.split("T");
    var _loc3_: any[] = _loc2_[0].split("-");
    var _loc4_: any[] = _loc2_[1].split(":");
    return new Date(_loc3_[0], _loc3_[1] - 1, _loc3_[2], _loc4_[0], _loc4_[1], _loc4_[2]);
  }

  static encodeDated(param1: Date): string {
    var _loc3_: string = param1.fullYear.toString();
    var _loc4_: string = param1.month + 1 < 10 ? "0" + param1.month + 1 : (param1.month + 1).toString();
    var _loc5_: string = param1.date < 10 ? "0" + param1.date : param1.date.toString();
    var _loc6_: string = param1.hours < 10 ? "0" + param1.hours : param1.hours.toString();
    var _loc7_: string = param1.minutes < 10 ? "0" + param1.minutes : param1.minutes.toString();
    var _loc8_: string = param1.seconds < 10 ? "0" + param1.seconds : param1.seconds.toString();
    return _loc3_ + "-" + _loc4_ + "-" + _loc5_ + "T" + _loc6_ + ":" + _loc7_ + ":" + _loc8_;
  }

  static isToday(param1: Date): boolean {
    var _loc2_: Date = new Date();
    return param1.getDate() == _loc2_.getDate() && param1.getMonth() == _loc2_.getMonth() && param1.getFullYear() == _loc2_.getFullYear();
  }

  static dealWithStringDate(param1: string): Date {
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    var _loc5_: number = 0;
    var _loc6_: number = 0;
    if (param1.indexOf("-") > 0) {
      _loc2_ = int(parseInt(param1.split(" ")[1].split(":")[0]));
      _loc6_ = int(parseInt(param1.split(" ")[1].split(":")[1]));
      _loc3_ = int(parseInt(param1.split(" ")[0].split("-")[2]));
      _loc4_ = int(parseInt(param1.split(" ")[0].split("-")[1]) - 1);
      _loc5_ = int(parseInt(param1.split(" ")[0].split("-")[0]));
    }
    if (param1.indexOf("/") > 0) {
      if (param1.indexOf("PM") > 0) {
        _loc2_ = int(parseInt(param1.split(" ")[1].split(":")[0]) + 12);
      }
      else {
        _loc2_ = int(parseInt(param1.split(" ")[1].split(":")[0]));
      }
      _loc6_ = int(parseInt(param1.split(" ")[1].split(":")[1]));
      _loc3_ = int(parseInt(param1.split(" ")[0].split("/")[1]));
      _loc4_ = int(parseInt(param1.split(" ")[0].split("/")[0]) - 1);
      _loc5_ = int(parseInt(param1.split(" ")[0].split("/")[2]));
    }
    return new Date(_loc5_, _loc4_, _loc3_, _loc2_, _loc6_);
  }

  static dateFormat(param1: Date): string {
    var _loc3_: string = param1.fullYear.toString();
    var _loc4_: string = param1.month + 1 < 10 ? "0" + (param1.month + 1) : (param1.month + 1).toString();
    var _loc5_: string = param1.date < 10 ? "0" + param1.date : param1.date.toString();
    var _loc6_: string = param1.hours < 10 ? "0" + param1.hours : param1.hours.toString();
    var _loc7_: string = param1.minutes < 10 ? "0" + param1.minutes : param1.minutes.toString();
    var _loc8_: string = param1.seconds < 10 ? "0" + param1.seconds : param1.seconds.toString();
    return _loc3_ + "-" + _loc4_ + "-" + _loc5_ + " " + _loc6_ + ":" + _loc7_ + ":" + _loc8_;
  }

}
$class(DateUtils, "road7th.utils.DateUtils");
