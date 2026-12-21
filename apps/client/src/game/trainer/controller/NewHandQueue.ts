// Gerado de `trainer/controller/NewHandQueue.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";
import { Step } from "../data/Step";
import { NewHandGuideManager } from "./NewHandGuideManager";

export class NewHandQueue {
  declare _queue: any[];
  declare _isDelay: boolean;

  static _instance: NewHandQueue = null;

  constructor(param1: NewHandQueueEnforcer) {
    $init(this);
    this._queue = new Array();
    this._isDelay = false;
    StageReferance.stage.addEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
  }

  static get Instance(): NewHandQueue {
    if (!NewHandQueue._instance) {
      NewHandQueue._instance = new NewHandQueue(new NewHandQueueEnforcer());
    }
    return NewHandQueue._instance;
  }

  push(param1: Step): void {
    this._queue.push(param1);
    if (this._queue.length == 1) {
      this._queue[0].prepare();
    }
  }

  __enterFrame(param1: Event): void {
    var _loc2_: Step = null;
    if (this._isDelay) {
      _loc2_ = this._queue[0];
      --_loc2_.delay;
      if (_loc2_.delay <= 0) {
        _loc2_.prepare();
        this._isDelay = false;
      }
    }
    else {
      this.execute();
    }
  }

  execute(): void {
    var _loc1_: Step = null;
    if (!this._queue) {
      return;
    }
    if (this._queue.length > 0) {
      _loc1_ = this._queue[0];
      if (_loc1_.execute()) {
        if (_loc1_.ID != Step.POP_LOST) {
          NewHandGuideManager.Instance.progress = _loc1_.ID;
        }
        _loc1_.finish();
        _loc1_.dispose();
        if (this._queue) {
          this._queue.shift();
          this.next();
        }
      }
    }
  }

  next(): void {
    var _loc1_: Step = null;
    if (this._queue.length > 0) {
      _loc1_ = this._queue[0];
      if (_loc1_.delay > 0) {
        this._isDelay = true;
      }
      else {
        _loc1_.prepare();
      }
    }
  }

  dispose(): void {
    StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "__enterFrame"));
    NewHandQueue._instance = null;
    this._queue = null;
  }

}
$class(NewHandQueue, "trainer.controller.NewHandQueue", {
  fields(this: NewHandQueue) {
    this._queue ??= null;
    this._isDelay ??= false;
  },
});

class NewHandQueueEnforcer {
  constructor() {
    $init(this);
  }

}
$class(NewHandQueueEnforcer, "trainer.controller.NewHandQueueEnforcer");
