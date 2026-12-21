// Gerado de `game/actions/PlayerWalkAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { Point } from "@ddt/flash/geom/Point";
import { GameManager } from "../GameManager";
import { GameCharacter } from "../../ddt/view/character/GameCharacter";
import { GamePlayer } from "../objects/GamePlayer";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { AnimationLevel } from "../animations/AnimationLevel";
import type { GameLiving } from "../objects/GameLiving";
import type { LocalPlayer } from "../model/LocalPlayer";

export class PlayerWalkAction extends BaseAction {
  declare _living: GameLiving;
  declare _action: any;
  declare _target: Point;
  declare _dir: number;
  declare _self: LocalPlayer;

  constructor(param1: GameLiving, param2: Point, param3: number, param4: any = null) {
    param3 = +param3;
    super();
    this._isFinished = false;
    this._self = GameManager.Instance.Current.selfGamePlayer;
    this._living = param1;
    this._action = !!Boolean(param4) ? param4 : GameCharacter.WALK;
    this._target = param2;
    this._dir = param3;
  }

  connect(param1: BaseAction): boolean {
    var _loc2_: PlayerWalkAction = $as(param1, PlayerWalkAction);
    if (_loc2_) {
      this._target = _loc2_._target;
      this._dir = _loc2_._dir;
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
    var _loc1_: Point = null;
    if (Point.distance(this._living.pos, this._target) <= this._living.stepX || this._target.x == this._living.x) {
      this.finish();
    }
    else if (this._living.info) {
      this._living.info.direction = int(this._dir);
      _loc1_ = this._living.getNextWalkPoint(this._living.info.direction);
      if (_loc1_ == null || this._living.info.direction > 0 && _loc1_.x >= this._target.x || this._living.info.direction < 0 && _loc1_.x <= this._target.x) {
        this.finish();
      }
      else {
        this._living.info.pos = _loc1_;
        this._living.doAction(this._action);
        if ($is(this._living, GamePlayer)) {
          (this._living as GamePlayer).body.WingState = GameCharacter.GAME_WING_MOVE;
        }
        SoundManager.instance.play("044", false, false);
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
    this._living.doAction(GameCharacter.STAND);
    this._isFinished = true;
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this._living.info.pos = this._target;
    this._living.info.direction = int(this._dir);
    this._living.stopMoving();
  }

}
$class(PlayerWalkAction, "game.actions.PlayerWalkAction", {
  fields(this: PlayerWalkAction) {
    this._living ??= null;
    this._action ??= undefined;
    this._target ??= null;
    this._dir ??= NaN;
    this._self ??= null;
  },
});
