// Gerado de `littleGame/actions/LittleActionManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import type { LittleAction } from "./LittleAction";

export class LittleActionManager {
  declare _queue: any[];

  constructor() {
    $init(this);
    this._queue = new Array();
  }

  act(action: LittleAction): void {
    var c: LittleAction = null;
    for (var i: number = 0; i < this._queue.length; i++) {
      c = this._queue[i];
      if (c.connect(action)) {
        return;
      }
      if (c.canReplace(action)) {
        action.prepare();
        this._queue[i] = action;
        return;
      }
    }
    this._queue.push(action);
    if (this._queue.length == 1) {
      action.prepare();
    }
  }

  execute(): void {
    var c: LittleAction = null;
    if (this._queue.length > 0) {
      c = this._queue[0];
      if (!c.isFinished) {
        c.execute();
      }
      else {
        this._queue.shift();
        if (this._queue.length > 0) {
          this._queue[0].prepare();
        }
      }
    }
  }

  dispose(): void {
    var action: LittleAction = null;
    for (action of $each(this._queue)) {
      action.cancel();
    }
    this._queue = null;
  }

}
$class(LittleActionManager, "littleGame.actions.LittleActionManager", {
  fields(this: LittleActionManager) {
    this._queue ??= null;
  },
});
