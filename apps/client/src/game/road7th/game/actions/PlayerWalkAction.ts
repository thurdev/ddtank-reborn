// Gerado de `road7th/game/actions/PlayerWalkAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { Point } from "@ddt/flash/geom/Point";
import { GameManager } from "../../manager/GameManager";
import { GameCharacter } from "../object/GameCharacter";
import { AnimationLevel } from "../animations/AnimationLevel";
import type { GameLiving } from "../object/GameLiving";
import type { LocalPlayer } from "../model/LocalPlayer";

export class PlayerWalkAction extends BaseAction {
  declare _living: GameLiving;
  declare _action: any;
  declare _target: Point;
  declare _dir: number;
  declare _self: LocalPlayer;

  constructor(living: GameLiving, target: Point, dir: number, action: any = null) {
    dir = +dir;
    super();
    this._isFinished = false;
    this._self = GameManager.Instance.Current.selfGamePlayer;
    this._living = living;
    this._action = Boolean(action) ? action : GameCharacter.WALK;
    this._target = target;
    this._dir = dir;
  }

  connect(action: BaseAction): boolean {
    var walk: PlayerWalkAction = $as(action, PlayerWalkAction);
    if (Boolean(walk)) {
      this._target = walk._target;
      this._dir = walk._dir;
      return true;
    }
    return false;
  }

  prepare(): void {
    if (this._isPrepare) {
      return;
    }
    this._isPrepare = true;
    if (this._living.isLiving) {
      this._living.startMoving();
    }
    else {
      this.finish();
    }
  }

  execute(): void {
    var p: any = null;
    if (Point.distance(this._living.pos, this._target) <= this._living.stepX || this._target.x == this._living.x) {
      this.finish();
    }
    else {
      this._living.info.direction = this._target.x > this._living.x ? 1 : int(-1);
      p = this._living.getNextWalkPoint(this._living.info.direction);
      if (p == null || this._living.info.direction > 0 && p.x >= this._target.x || this._living.info.direction < 0 && p.x <= this._target.x) {
        this.finish();
      }
      else {
        this._living.info.pos = p;
        this._living.doAction(this._action);
        if (!this._living.info.isHidden) {
          this._living.needFocus(0, 0, { "strategy": "directly", "priority": AnimationLevel.MIDDLE });
        }
      }
    }
  }

  finish(): void {
    this._living.info.pos = this._target;
    this._living.info.direction = int(this._dir);
    this._living.stopMoving();
    this._isFinished = true;
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this._living.info.pos = this._target;
    this._living.info.direction = int(this._dir);
    this._living.stopMoving();
  }

}
$class(PlayerWalkAction, "road7th.game.actions.PlayerWalkAction", {
  fields(this: PlayerWalkAction) {
    this._living ??= null;
    this._action ??= undefined;
    this._target ??= null;
    this._dir ??= NaN;
    this._self ??= null;
  },
});
