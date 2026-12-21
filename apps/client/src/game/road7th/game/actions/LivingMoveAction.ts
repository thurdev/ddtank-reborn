// Gerado de `road7th/game/actions/LivingMoveAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { clearTimeout } from "@ddt/flash/utils/functions";
import type { GameLiving } from "../object/GameLiving";

export class LivingMoveAction extends BaseAction {
  declare _living: GameLiving;
  declare _path: any[];
  declare _dir: number;
  declare _currentPathIndex: number;
  declare _endAction: string;
  declare _delayForShootBool: boolean;
  declare _endFunc: Function;
  declare _timeOutID: number;

  constructor(living: GameLiving, path: any[], dir: number, endAction: string = "", endFunc: Function = null) {
    dir |= 0;
    super();
    this._living = living;
    this._path = path;
    this._dir = dir;
    this._endAction = endAction;
    this._endFunc = endFunc;
  }

  prepare(): void {
    if (this._living.isLiving) {
      this._living.startMoving();
      if (this._path[0].x < this._path[this._path.length - 1].x) {
        this._living.movie.scaleX = -1;
      }
      else if (this._path[0].x > this._path[this._path.length - 1].x) {
        this._living.movie.scaleX = 1;
      }
    }
    else {
      this.finish();
    }
  }

  execute(): void {
    var pos: any = null;
    if (this._delayForShootBool) {
      return;
    }
    if (Boolean(this._path[this._currentPathIndex])) {
      pos = this._path[this._currentPathIndex];
      this._living.info.pos = pos;
    }
    ++this._currentPathIndex;
    if (this._currentPathIndex >= this._path.length) {
      if (this._endAction != "") {
        this._living.doAction(this._endAction);
      }
      else {
        this._living.info.doDefaultAction();
      }
      this.finish();
    }
  }

  finish(): void {
    this._living.stopMoving();
    this._isFinished = true;
    this._living = null;
    if (this._endFunc != null) {
      this._endFunc();
    }
  }

  delayForShoot(): void {
    if (Boolean(this._living) && Boolean(this._living.info)) {
      this._living.info.shoot(null);
    }
    this._isFinished = true;
    this._living = null;
    if (Boolean(this._timeOutID)) {
      clearTimeout(this._timeOutID);
    }
  }

}
$class(LivingMoveAction, "road7th.game.actions.LivingMoveAction", {
  fields(this: LivingMoveAction) {
    this._living ??= null;
    this._path ??= null;
    this._dir ??= 0;
    this._currentPathIndex = 0;
    this._endAction ??= null;
    this._delayForShootBool ??= false;
    this._endFunc ??= null;
    this._timeOutID ??= 0;
  },
});
