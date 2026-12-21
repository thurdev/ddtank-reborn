// Gerado de `ddt/manager/CheckSpeedManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { TimeCountDown } from "../view/bossbox/TimeCountDown";
import { SocketManager } from "./SocketManager";
import { CrazyTankSocketEvent } from "../events/CrazyTankSocketEvent";
import { TimeBoxEvent } from "../view/bossbox/TimeBoxEvent";
import type { PackageIn } from "../../road7th/comm/PackageIn";
import type { Event } from "@ddt/flash/events/Event";

export class CheckSpeedManager extends EventDispatcher {
  declare _time: TimeCountDown;
  declare minuscheck: number;
  declare _delaySumTime1: number;

  static _instance: CheckSpeedManager = null;

  constructor() {
    super();
    $init(this);
    this.setup();
  }

  static get instance(): CheckSpeedManager {
    if (CheckSpeedManager._instance == null) {
      CheckSpeedManager._instance = new CheckSpeedManager();
    }
    return CheckSpeedManager._instance;
  }

  init(): void {
    this._time = new TimeCountDown(1000);
  }

  initEvent(): void {
    this._time.addEventListener(TimeCountDown.COUNTDOWN_COMPLETE, $m(this, "_timeOver"));
    this._time.addEventListener(TimeCountDown.COUNTDOWN_ONE, $m(this, "_timeOne"));
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.BAOLTFUNCTION, $m(this, "_getTimeCheck"));
  }

  setup(): void {
    this.init();
    this.initEvent();
  }

  startDelayTime1(): void {
    //ConsoleLog.write("start");
    this.resetTime();
  }

  resetTime(): void {
    this._time.setTimeOnMinute(this.minuscheck);
    this.delaySumTime1 = int(this.minuscheck * 60);
    //ConsoleLog.write("this.delaySumTime1: " + this.delaySumTime1.toString());
    //ConsoleLog.write("set time");
  }

  removeEvent(): void {
    this._time.removeEventListener(TimeCountDown.COUNTDOWN_COMPLETE, $m(this, "_timeOver"));
    this._time.removeEventListener(TimeCountDown.COUNTDOWN_ONE, $m(this, "_timeOne"));
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.BAOLTFUNCTION, $m(this, "_getTimeCheck"));
  }

  _getTimeCheck(evt: CrazyTankSocketEvent): void {
    var pkg: PackageIn = evt.pkg;
    pkg.readInt();
    this.resetTime();
  }

  _timeOver(e: Event): void {
    //hết giờ
    SocketManager.Instance.out.sendpkgCheckHack();
    //ConsoleLog.write("hi");
  }

  _timeOne(e: Event): void {
    this.delaySumTime1--;
  }

  set delaySumTime1(value: number) {
    value |= 0;
    this._delaySumTime1 = value;
    var evt: TimeBoxEvent = new TimeBoxEvent(TimeBoxEvent.UPDATETIMECOUNT);
    evt.delaySumTime = this._delaySumTime1;
    this.dispatchEvent(evt);
  }

  get delaySumTime1(): number {
    return this._delaySumTime1;
  }

}
$class(CheckSpeedManager, "ddt.manager.CheckSpeedManager", {
  fields(this: CheckSpeedManager) {
    this._time ??= null;
    this.minuscheck = 5;
    this._delaySumTime1 = 0;
  },
  describe: "a:delaySumTime1:int:readwrite",
});
