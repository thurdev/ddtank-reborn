// Gerado de `game/actions/ChangeDirectionAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { ActionMovie } from "../../road/game/resource/ActionMovie";
import type { GameLiving } from "../objects/GameLiving";

export class ChangeDirectionAction extends BaseAction {
  declare _living: GameLiving;
  declare _dir: number;
  declare _direction: string;

  constructor(param1: GameLiving, param2: number) {
    param2 |= 0;
    super();
    this._living = param1;
    this._dir = param2;
    if (this._dir > 0) {
      this._direction = ActionMovie.RIGHT;
    }
    else {
      this._direction = ActionMovie.LEFT;
    }
  }

  canReplace(param1: BaseAction): boolean {
    var _loc2_: ChangeDirectionAction = $as(param1, ChangeDirectionAction);
    if (_loc2_ && this._dir == _loc2_.dir) {
      return true;
    }
    return false;
  }

  connect(param1: BaseAction): boolean {
    var _loc2_: ChangeDirectionAction = $as(param1, ChangeDirectionAction);
    if (_loc2_ && this._dir == _loc2_.dir) {
      return true;
    }
    return false;
  }

  get dir(): number {
    return this._dir;
  }

  prepare(): void {
    if (this._isPrepare) {
      return;
    }
    this._isPrepare = true;
    if (!this._living.isLiving) {
      this._isFinished = true;
    }
  }

  execute(): void {
    this._living.actionMovie.direction = this._direction;
    this._isFinished = true;
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this._living.actionMovie.direction = this._direction;
  }

}
$class(ChangeDirectionAction, "game.actions.ChangeDirectionAction", {
  fields(this: ChangeDirectionAction) {
    this._living ??= null;
    this._dir ??= 0;
    this._direction ??= null;
  },
  describe: "a:dir:int:readonly",
});
