// Gerado de `game/actions/ActionManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init } from "@ddt/flash/as3";
import { getQualifiedClassName } from "@ddt/flash/utils/functions";
import { SocketManager } from "../../ddt/manager/SocketManager";
import type { BaseAction } from "./BaseAction";

export class ActionManager {
  declare _queue: any[];

  constructor() {
    $init(this);
    this._queue = new Array();
  }

  act(param1: BaseAction): void {
    var _loc3_: BaseAction = null;
    var _loc2_: number = 0;
    while (_loc2_ < this._queue.length) {
      _loc3_ = this._queue[_loc2_];
      if (_loc3_.connect(param1)) {
        return;
      }
      if (_loc3_.canReplace(param1)) {
        param1.prepare();
        this._queue[_loc2_] = param1;
        return;
      }
      _loc2_++;
    }
    this._queue.push(param1);
    if (this._queue.length == 1) {
      param1.prepare();
    }
  }

  execute(): void {
    var _loc1_: BaseAction = null;
    if (this._queue.length > 0) {
      _loc1_ = this._queue[0];
      if (!_loc1_.isFinished) {
        _loc1_.execute();
      }
      else {
        this._queue.shift();
        if (this._queue.length > 0) {
          this._queue[0].prepare();
        }
      }
    }
  }

  traceAllRemainAction(param1: string = ""): void {
    var _loc4_: string = null;
    var _loc5_: any[] = null;
    var _loc2_: string = "";
    var _loc3_: number = 0;
    while (_loc3_ < this._queue.length) {
      _loc4_ = getQualifiedClassName(this._queue[_loc3_]);
      _loc5_ = _loc4_.split("::");
      _loc2_ += _loc5_[_loc5_.length - 1] + " | ";
      _loc3_++;
    }
    SocketManager.Instance.out.sendErrorMsg("客户端卡死了" + param1 + " : " + _loc2_);
  }

  get actionCount(): number {
    return this._queue.length;
  }

  executeAtOnce(): void {
    var _loc1_: BaseAction = null;
    for (_loc1_ of $each(this._queue)) {
      _loc1_.executeAtOnce();
    }
  }

  clear(): void {
    var _loc1_: BaseAction = null;
    for (_loc1_ of $each(this._queue)) {
      _loc1_.cancel();
    }
    this._queue = [];
  }

}
$class(ActionManager, "game.actions.ActionManager", {
  fields(this: ActionManager) {
    this._queue ??= null;
  },
  describe: "a:actionCount:int:readonly",
});
