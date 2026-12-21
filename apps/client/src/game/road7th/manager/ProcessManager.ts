// Gerado de `road7th/manager/ProcessManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { Global } from "../core/Global";
import { Event } from "@ddt/flash/events/Event";
import { getTimer } from "@ddt/flash/utils/functions";
import type { IProcessObject } from "../interfaces/IProcessObject";

export class ProcessManager {
  declare _queue: IProcessObject[];
  declare _startup: boolean;
  declare _elapsed: number;

  static _ins: ProcessManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): ProcessManager {
    if (ProcessManager._ins == null) {
      ProcessManager._ins = new ProcessManager();
    }
    return ProcessManager._ins;
  }

  addObject(obj: IProcessObject): void {
    if (!obj.onProcess) {
      obj.onProcess = true;
      this._queue.push(obj);
      this.startup();
    }
  }

  removeObject(obj: IProcessObject): void {
    var idx: number = 0;
    if (obj.onProcess) {
      idx = this._queue.indexOf(obj);
      if (idx >= 0) {
        this._queue.splice(idx, 1);
      }
      obj.onProcess = false;
      if (this._queue.length <= 0) {
        this.shutdown();
      }
    }
  }

  startup(): void {
    if (!this._startup) {
      Global.mainStage.addEventListener(Event.ENTER_FRAME, $m(this, "__onFrame"));
      this._elapsed = getTimer();
      this._startup = true;
    }
  }

  __onFrame(event: Event): void {
    var obj: any = null;
    var now: number = getTimer();
    var rate: number = now - this._elapsed;
    for (obj of $each(this._queue)) {
      obj.process(rate);
    }
    this._elapsed = now;
  }

  shutdown(): void {
    if (this._startup) {
      Global.mainStage.removeEventListener(Event.ENTER_FRAME, $m(this, "__onFrame"));
      this._startup = false;
    }
  }

}
$class(ProcessManager, "road7th.manager.ProcessManager", {
  fields(this: ProcessManager) {
    this._queue = [];
    this._startup = false;
    this._elapsed ??= 0;
  },
});
