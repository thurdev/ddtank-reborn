// Gerado de `littleGame/LittleGamePacketQueue.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, trace } from "@ddt/flash/as3";
import { IProcessObject } from "../ddt/interfaces/IProcessObject";
import { ProcessManager } from "../ddt/manager/ProcessManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import type { LittleGameSocketEvent } from "./events/LittleGameSocketEvent";
import type { Event } from "@ddt/flash/events/Event";

export class LittleGamePacketQueue {
  declare _executable: any[];
  declare _waitlist: any[];
  declare _lifeTime: number;
  declare _onProcess: boolean;

  static _ins: LittleGamePacketQueue = null;

  constructor() {
    $init(this);
  }

  static get Instance(): LittleGamePacketQueue {
    return LittleGamePacketQueue._ins = LittleGamePacketQueue._ins || new LittleGamePacketQueue();
  }

  addQueue(event: LittleGameSocketEvent): void {
    this._waitlist.push(event);
  }

  startup(): void {
    ProcessManager.Instance.addObject(this);
  }

  shutdown(): void {
    ProcessManager.Instance.removeObject(this);
  }

  setLifeTime(time: number): void {
    time |= 0;
    this._lifeTime = time;
  }

  reset(): void {
    this._executable = [];
    this._waitlist = [];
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
    var count: number = 0;
    var i: number = 0;
    var j: number = 0;
    var evt: LittleGameSocketEvent = null;
    ++this._lifeTime;
    if (this.running) {
      count = 0;
      for (i = 0; i < this._waitlist.length; i++) {
        evt = this._waitlist[i];
        if (evt.pkg.extend2 > this._lifeTime) {
          break;
        }
        this._executable.push(evt);
        count++;
      }
      this._waitlist.splice(0, count);
      count = 0;
      for (j = 0; j < this._executable.length; j++) {
        if (this.running) {
          this.dispatchEvent(this._executable[j]);
          count++;
        }
      }
      this._executable.splice(0, count);
    }
  }

  dispatchEvent(event: Event): void {
    try {
      SocketManager.Instance.dispatchEvent(event);
    } catch (err: any) {
      SocketManager.Instance.out.sendErrorMsg("type:" + event.type + "msg:" + err.message + "\r\n" + err.getStackTrace());
      trace(event.type, err.message, err.getStackTrace());
    }
  }

}
$class(LittleGamePacketQueue, "littleGame.LittleGamePacketQueue", {
  implements: [IProcessObject],
  fields(this: LittleGamePacketQueue) {
    this._executable ??= null;
    this._waitlist ??= null;
    this._lifeTime ??= 0;
    this._onProcess = false;
  },
  describe: "v:_waitlist:Array;a:onProcess:Boolean:readwrite;a:running:Boolean:readonly",
});
