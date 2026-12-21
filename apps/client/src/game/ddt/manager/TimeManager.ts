// Gerado de `ddt/manager/TimeManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $statics, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { getTimer } from "@ddt/flash/utils/functions";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { Event } from "@ddt/flash/events/Event";
import { LanguageMgr } from "./LanguageMgr";

export class TimeManager {
  declare _serverDate: Date;
  declare _serverTick: number;
  declare _enterFightTime: number;
  declare _startGameTime: Date;
  declare _currentTime: Date;
  declare _totalGameTime: number;

  static readonly DAY_TICKS: number = 1000 * 24 * 60 * 60;
  static readonly HOUR_TICKS: number = 1000 * 60 * 60;
  static readonly Minute_TICKS: number = 1000 * 60;
  static readonly Second_TICKS: number = 1000;
  declare static _dispatcher: EventDispatcher;
  static CHANGE: string = "change";
  static _instance: TimeManager = null;

  constructor() {
    $init(this);
  }

  static addEventListener(param1: string, param2: Function): void {
    TimeManager._dispatcher.addEventListener(param1, param2);
  }

  static removeEventListener(param1: string, param2: Function): void {
    TimeManager._dispatcher.removeEventListener(param1, param2);
  }

  static get Instance(): TimeManager {
    if (TimeManager._instance == null) {
      TimeManager._instance = new TimeManager();
    }
    return TimeManager._instance;
  }

  setup(): void {
    this._serverDate = new Date();
    this._serverTick = getTimer();
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.SYS_DATE, $m(this, "__update"));
  }

  __update(param1: CrazyTankSocketEvent): void {
    this._serverTick = getTimer();
    this._serverDate = param1.pkg.readDate();
  }

  Now(): Date {
    return new Date(this._serverDate.getTime() + getTimer() - this._serverTick);
  }

  get serverDate(): Date {
    return this._serverDate;
  }

  get currentDay(): number {
    return this.Now().getDay();
  }

  TimeSpanToNow(param1: Date): Date {
    return new Date(Math.abs(this._serverDate.getTime() + getTimer() - this._serverTick - param1.time));
  }

  TotalDaysToNow(param1: Date): number {
    return (this._serverDate.getTime() + getTimer() - this._serverTick - param1.time) / TimeManager.DAY_TICKS;
  }

  TotalHoursToNow(param1: Date): number {
    return (this._serverDate.getTime() + getTimer() - this._serverTick - param1.time) / TimeManager.HOUR_TICKS;
  }

  TotalMinuteToNow(param1: Date): number {
    return (this._serverDate.getTime() + getTimer() - this._serverTick - param1.time) / TimeManager.Minute_TICKS;
  }

  TotalSecondToNow(param1: Date): number {
    return (this._serverDate.getTime() + getTimer() - this._serverTick - param1.time) / TimeManager.Second_TICKS;
  }

  TotalDaysToNow2(param1: Date): number {
    var _loc2_: Date = this.Now();
    _loc2_.setHours(0, 0, 0, 0);
    var _loc3_: Date = new Date(param1.time);
    _loc3_.setHours(0, 0, 0, 0);
    return (_loc2_.time - _loc3_.time) / TimeManager.DAY_TICKS;
  }

  set totalGameTime(param1: number) {
    param1 |= 0;
    this._totalGameTime = param1;
    TimeManager._dispatcher.dispatchEvent(new Event(TimeManager.CHANGE));
  }

  get totalGameTime(): number {
    return int(this._totalGameTime);
  }

  get enterFightTime(): number {
    return this._enterFightTime;
  }

  set enterFightTime(param1: number) {
    param1 = +param1;
    this._enterFightTime = param1;
  }

  getMaxRemainDateStr(param1: Date, param2: number = 1): string {
    param2 |= 0;
    var _loc7_: string = null;
    if (!param1) {
      return "0" + LanguageMgr.GetTranslation("second");
    }
    var _loc3_: number = param1.getTime();
    var _loc4_: number = this.Now().getTime();
    var _loc5_: number = _loc3_ - _loc4_;
    _loc5_ = _loc5_ - 10000 < 0 ? Number(_loc5_) : Number(_loc5_ - 10000);
    _loc5_ = _loc5_ < 0 ? Number(0) : Number(_loc5_);
    var _loc6_: number = 0;
    if (_loc5_ / TimeManager.DAY_TICKS > 1) {
      if (param2 == 1) {
        _loc6_ = int(Math.floor(_loc5_ / TimeManager.DAY_TICKS));
      }
      else {
        _loc6_ = int(Math.ceil(_loc5_ / TimeManager.DAY_TICKS));
      }
      _loc7_ = _loc6_ + LanguageMgr.GetTranslation("day");
    }
    else if (_loc5_ / TimeManager.HOUR_TICKS > 1) {
      _loc6_ = int(_loc5_ / TimeManager.HOUR_TICKS);
      _loc7_ = _loc6_ + LanguageMgr.GetTranslation("hour");
    }
    else if (_loc5_ / TimeManager.Minute_TICKS > 1) {
      _loc6_ = int(_loc5_ / TimeManager.Minute_TICKS);
      _loc7_ = _loc6_ + LanguageMgr.GetTranslation("minute");
    }
    else {
      _loc6_ = int(_loc5_ / TimeManager.Second_TICKS);
      _loc7_ = _loc6_ + LanguageMgr.GetTranslation("second");
    }
    return _loc7_;
  }

}
$class(TimeManager, "ddt.manager.TimeManager", {
  fields(this: TimeManager) {
    this._serverDate ??= null;
    this._serverTick ??= 0;
    this._enterFightTime ??= NaN;
    this._startGameTime ??= null;
    this._currentTime ??= null;
    this._totalGameTime ??= NaN;
  },
  describe: "a:serverDate:Date:readonly;a:currentDay:Number:readonly;a:totalGameTime:int:readwrite;a:enterFightTime:Number:readwrite",
});
$statics(TimeManager, ["_dispatcher"], () => {
  TimeManager._dispatcher = new EventDispatcher();
});
