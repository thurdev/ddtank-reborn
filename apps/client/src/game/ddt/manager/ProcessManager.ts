// Gerado de `ddt/manager/ProcessManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m } from "@ddt/flash/as3";
import { Shape } from "@ddt/flash/display/Shape";
import { getTimer } from "@ddt/flash/utils/functions";
import { Event } from "@ddt/flash/events/Event";
import type { IProcessObject } from "../interfaces/IProcessObject";

export class ProcessManager {
  declare _objects: IProcessObject[];
  declare _startup: boolean;
  declare _shape: Shape;
  declare _elapsed: number;
  declare _virtualTime: number;

  static _ins: ProcessManager = null;

  constructor() {
    $init(this);
  }

  static get Instance(): ProcessManager {
    return ProcessManager._ins = ProcessManager._ins || new ProcessManager();
  }

  addObject(param1: IProcessObject): IProcessObject {
    if (!param1.onProcess) {
      param1.onProcess = true;
      this._objects.push(param1);
      this.startup();
    }
    return param1;
  }

  removeObject(param1: IProcessObject): IProcessObject {
    var _loc2_: number = 0;
    if (param1.onProcess) {
      param1.onProcess = false;
      _loc2_ = this._objects.indexOf(param1);
      if (_loc2_ >= 0) {
        this._objects.splice(_loc2_, 1);
      }
    }
    return param1;
  }

  startup(): void {
    if (!this._startup) {
      this._elapsed = getTimer();
      this._shape.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
      this._startup = true;
    }
  }

  __enterFrame(param1: Event): void {
    var _loc4_: IProcessObject = null;
    var _loc2_: number = getTimer();
    var _loc3_: number = _loc2_ - this._elapsed;
    for (_loc4_ of $each(this._objects)) {
      _loc4_.process(_loc3_);
    }
    this._elapsed = _loc2_;
  }

  shutdown(): void {
    this._shape.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    this._startup = false;
  }

  get running(): boolean {
    return this._startup;
  }

}
$class(ProcessManager, "ddt.manager.ProcessManager", {
  fields(this: ProcessManager) {
    this._objects ??= null;
    this._startup = false;
    this._shape ??= null;
    this._elapsed ??= 0;
    this._virtualTime ??= 0;
    this._objects = [];
    this._shape = new Shape();
  },
  describe: "a:running:Boolean:readonly",
});
