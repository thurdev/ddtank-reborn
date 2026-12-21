// Gerado de `game/actions/LivingMoveAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { GameSmallEnemy } from "../objects/GameSmallEnemy";
import { AnimationLevel } from "../animations/AnimationLevel";
import type { GameLiving } from "../objects/GameLiving";

export class LivingMoveAction extends BaseAction {
  declare _living: GameLiving;
  declare _path: any[];
  declare _currentPathIndex: number;
  declare _dir: number;
  declare _endAction: string;

  constructor(param1: GameLiving, param2: any[], param3: number, param4: string = "") {
    param3 |= 0;
    super();
    this._isFinished = false;
    this._living = param1;
    this._path = param2;
    this._dir = param3;
    this._currentPathIndex = 0;
    this._endAction = param4;
  }

  prepare(): void {
    if (this._living.isLiving) {
      this._living.startMoving();
      if (!($is(this._living, GameSmallEnemy)) || this._living == this._living.map.currentFocusedLiving) {
        this._living.needFocus(0, 0, { "strategy": "directly", "priority": AnimationLevel.LOW });
      }
      if (this._path[0].x < this._path[this._path.length - 1].x) {
        this._living.actionMovie.scaleX = -1;
      }
      else if (this._path[0].x > this._path[this._path.length - 1].x) {
        this._living.actionMovie.scaleX = 1;
      }
    }
    else {
      this.finish();
    }
  }

  execute(): void {
    if ($is(this._living, GameSmallEnemy)) {
      this._living.map.requestForFocus(this._living, AnimationLevel.LOW);
    }
    else {
      this._living.needFocus(0, 0, { "strategy": "directly", "priority": AnimationLevel.LOW });
    }
    if (this._path[this._currentPathIndex]) {
      this._living.info.pos = this._path[this._currentPathIndex];
    }
    ++this._currentPathIndex;
    if (this._currentPathIndex >= this._path.length) {
      this.finish();
      if (this._endAction != "") {
        this._living.doAction(this._endAction);
      }
      else {
        this._living.info.doDefaultAction();
      }
    }
  }

  finish(): void {
    this._living.stopMoving();
    this._isFinished = true;
  }

  cancel(): void {
    this._isFinished = true;
  }

}
$class(LivingMoveAction, "game.actions.LivingMoveAction", {
  fields(this: LivingMoveAction) {
    this._living ??= null;
    this._path ??= null;
    this._currentPathIndex = 0;
    this._dir ??= 0;
    this._endAction ??= null;
  },
});
