// Gerado de `road7th/game/actions/ActionManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { getQualifiedClassName } from "@ddt/flash/utils/functions";
import type { BaseAction } from "./BaseAction";

export class ActionManager {
  declare _queue: any[];

  constructor() {
    $init(this);
    this._queue = new Array();
  }

  act(action: BaseAction): void {
    var c: any = null;
    for (var i: number = 0; i < this._queue.length; i++) {
      c = this._queue[i];
      if (Boolean(c.connect(action))) {
        return;
      }
      if (Boolean(c.canReplace(action))) {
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
    var c: any = null;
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

  traceAllRemainAction(): void {
    var action: any = null;
    var actionClassName: any = null;
    for (action of $each(this._queue)) {
      actionClassName = getQualifiedClassName(action);
    }
  }

  get actionCount(): number {
    return this._queue.length;
  }

  executeAtOnce(): void {
    var action: any = null;
    for (action of $each(this._queue)) {
      action.executeAtOnce();
    }
  }

  clear(): void {
    var action: any = null;
    for (action of $each(this._queue)) {
      action.cancel();
    }
    this._queue = [];
  }

}
$class(ActionManager, "road7th.game.actions.ActionManager", {
  fields(this: ActionManager) {
    this._queue ??= null;
  },
  describe: "a:actionCount:int:readonly",
});
