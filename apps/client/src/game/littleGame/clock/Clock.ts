// Gerado de `littleGame/clock/Clock.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $sort, int, trace } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { IProcessObject } from "../../ddt/interfaces/IProcessObject";
import { TimeDelta } from "./TimeDelta";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ProcessManager } from "../../ddt/manager/ProcessManager";
import { LittleGameManager } from "../LittleGameManager";
import { SocketManager } from "../../ddt/manager/SocketManager";
import { LittleGameSocketEvent } from "../events/LittleGameSocketEvent";

export class Clock extends EventDispatcher {
  declare _deltas: TimeDelta[];
  declare _maxDeltas: number;
  declare _syncTimeDelta: number;
  declare _responsePending: boolean;
  declare _timeRequestSent: number;
  declare _latency: number;
  declare _latencyError: number;
  declare _backgroundWaitTime: number;
  declare _backgroundTimer: Timer;
  declare _bursting: boolean;
  declare _lockedInServerTime: boolean;
  declare _onProcess: boolean;
  declare _internalClock: number;

  constructor() {
    super();
    $init(this);
    this._maxDeltas = 10;
  }

  start(start: number, pingDelay: number = -1, burst: boolean = true): void {
    start |= 0; pingDelay |= 0;
    if (this.running) {
      return;
    }
    if (pingDelay != -1) {
      this._backgroundTimer = new Timer(pingDelay);
      this._backgroundTimer.addEventListener(TimerEvent.TIMER, $m(this, "__onTimer"));
      this._backgroundTimer.start();
    }
    this._internalClock = start;
    this._deltas = [];
    this._lockedInServerTime = false;
    this._responsePending = false;
    this._bursting = burst;
    this.addEvent();
    ProcessManager.Instance.addObject(this);
    this.ping();
  }

  ping(): void {
    this._timeRequestSent = this._internalClock;
    LittleGameManager.Instance.ping(this._timeRequestSent);
  }

  addEvent(): void {
    SocketManager.Instance.addEventListener(LittleGameSocketEvent.PONG, $m(this, "__pong"));
  }

  __pong(event: LittleGameSocketEvent): void {
    var serverTimeStamp: number = event.pkg.readInt();
    this.addTimeDelta(this._timeRequestSent, this._internalClock, serverTimeStamp);
    this._responsePending = false;
    if (this._bursting) {
      if (this._deltas.length >= this._maxDeltas) {
        this._bursting = false;
      }
      this.ping();
    }
  }

  addTimeDelta(clientSendTime: number, clientReceiveTime: number, serverTime: number): void {
    clientSendTime |= 0; clientReceiveTime |= 0; serverTime |= 0;
    var latency: number = (clientReceiveTime - clientSendTime) / 2;
    var clientServerDelta: number = serverTime - clientReceiveTime;
    var timeSyncDelta: number = int(clientServerDelta + latency);
    var delta: TimeDelta = new TimeDelta(latency, timeSyncDelta);
    this._deltas.push(delta);
    if (this._deltas.length > this._maxDeltas) {
      this._deltas.shift();
    }
    this.recalculate();
  }

  recalculate(): void {
    var tmp_deltas: TimeDelta[] = this._deltas.slice(0);
    $sort(tmp_deltas, $m(this, "compare"));
    var medianLatency: number = this.determineMedian(tmp_deltas);
    this.pruneOutliers(tmp_deltas, medianLatency, 1.5);
    this._latency = this.determineAverageLatency(tmp_deltas);
    if (!this._lockedInServerTime) {
      this._syncTimeDelta = this.determineAverage(tmp_deltas);
      this._lockedInServerTime = this._deltas.length == this._maxDeltas;
    }
  }

  determineAverage(deltas: TimeDelta[]): number {
    var td: TimeDelta = null;
    var total: number = 0;
    for (var i: number = 0; i < deltas.length; i++) {
      td = deltas[i];
      total += td.timeSyncDelta;
    }
    return int(total / deltas.length);
  }

  determineAverageLatency(deltas: TimeDelta[]): number {
    var td: TimeDelta = null;
    var total: number = 0;
    for (var i: number = 0; i < deltas.length; i++) {
      td = deltas[i];
      total += td.latency;
    }
    var lat: number = int(total / deltas.length);
    this._latencyError = int(Math.abs((deltas[deltas.length - 1] as TimeDelta).latency - lat));
    return lat;
  }

  pruneOutliers(deltas: TimeDelta[], median: number, threshold: number): void {
    median |= 0; threshold = +threshold;
    var td: TimeDelta = null;
    var maxValue: number = median * threshold;
    for (var i: number = deltas.length - 1; i >= 0; i--) {
      td = deltas[i];
      if (td.latency <= maxValue) {
        break;
      }
      deltas.splice(i, 1);
    }
  }

  determineMedian(deltas: TimeDelta[]): number {
    var ind: number = NaN;
    if (deltas.length % 2 == 0) {
      ind = deltas.length / 2 - 1;
      return int((deltas[ind].latency + deltas[ind + 1].latency) / 2);
    }
    ind = Math.floor(deltas.length / 2);
    return deltas[ind].latency;
  }

  compare(a: TimeDelta, b: TimeDelta): number {
    if (a.latency < b.latency) {
      return -1;
    }
    if (a.latency > b.latency) {
      return 1;
    }
    return 0;
  }

  removeEvent(): void {
  }

  dispose(): void {
  }

  get onProcess(): boolean {
    return this._onProcess;
  }

  set onProcess(val: boolean) {
    this._onProcess = val;
  }

  get running(): boolean {
    return this._onProcess;
  }

  process(rate: number): void {
    rate = +rate;
    this._internalClock = int(this._internalClock + rate);
  }

  __onTimer(event: TimerEvent): void {
    if (!this._responsePending && !this._bursting) {
      this.ping();
    }
    trace("clock_onMark" + this._internalClock + ";" + this._syncTimeDelta);
  }

  get time(): number {
    return this._internalClock + this._syncTimeDelta;
  }

  get latency(): number {
    return this._latency;
  }

  get latencyError(): number {
    return this._latencyError;
  }

  get maxDeltas(): number {
    return this._maxDeltas;
  }

  set maxDeltas(val: number) {
    val = +val;
    this._maxDeltas = val;
  }

}
$class(Clock, "littleGame.clock.Clock", {
  implements: [IProcessObject],
  fields(this: Clock) {
    this._deltas ??= null;
    this._maxDeltas ??= NaN;
    this._syncTimeDelta ??= 0;
    this._responsePending ??= false;
    this._timeRequestSent ??= NaN;
    this._latency ??= 0;
    this._latencyError ??= 0;
    this._backgroundWaitTime ??= 0;
    this._backgroundTimer ??= null;
    this._bursting ??= false;
    this._lockedInServerTime ??= false;
    this._onProcess ??= false;
    this._internalClock ??= 0;
  },
  describe: "a:onProcess:Boolean:readwrite;a:running:Boolean:readonly;a:time:Number:readonly;a:latency:int:readonly;a:latencyError:int:readonly;a:maxDeltas:Number:readwrite",
});
