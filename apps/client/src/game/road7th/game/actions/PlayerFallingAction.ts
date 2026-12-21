// Gerado de `road7th/game/actions/PlayerFallingAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $is } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { Point } from "@ddt/flash/geom/Point";
import { GameManager } from "../../manager/GameManager";
import { PlayerWalkAction } from "./PlayerWalkAction";
import { AnimationLevel } from "../animations/AnimationLevel";
import type { GameLiving } from "../object/GameLiving";
import type { Living } from "../model/Living";
import type { LocalPlayer } from "../model/LocalPlayer";

export class PlayerFallingAction extends BaseAction {
  declare _player: GameLiving;
  declare _info: Living;
  declare _target: Point;
  declare _isLiving: boolean;
  declare _canIgnore: boolean;
  declare _self: LocalPlayer;

  constructor(player: GameLiving, target: Point, isLiving: boolean, canIgnore: boolean) {
    super();
    this._target = target;
    this._isLiving = isLiving;
    if (!this._isLiving) {
      this._target.y += 70;
    }
    this._info = player.info;
    this._player = player;
    this._self = GameManager.Instance.Current.selfGamePlayer;
    this._canIgnore = canIgnore;
  }

  connect(action: BaseAction): boolean {
    var ac: PlayerFallingAction = $as(action, PlayerFallingAction);
    if (Boolean(ac) && ac._target.y < this._target.y) {
      return true;
    }
    return false;
  }

  canReplace(action: BaseAction): boolean {
    if ($is(action, PlayerWalkAction)) {
      if (this._canIgnore) {
        return true;
      }
    }
    return false;
  }

  prepare(): void {
    if (this._isPrepare) {
      return;
    }
    this._isPrepare = true;
    if (this._player.isLiving) {
      if (this._player.x == this._target.x || !this._canIgnore) {
        this._player.startMoving();
      }
      else {
        this.finish();
      }
    }
    else {
      this.finish();
    }
  }

  execute(): void {
    if (this._target.y - this._info.pos.y <= GameManager.FALL_SPEED) {
      this.executeAtOnce();
    }
    else {
      this._info.pos = new Point(this._target.x, this._info.pos.y + GameManager.FALL_SPEED);
      this._player.needFocus(0, 0, { "strategy": "directly", "priority": AnimationLevel.LOW });
    }
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this._info.pos = this._target;
    this._player.map.setCenter(this._info.pos.x, this._info.pos.y - 150, false);
    if (!this._isLiving) {
      this._info.die();
    }
    this.finish();
  }

  finish(): void {
    this._isFinished = true;
    this._player.stopMoving();
  }

}
$class(PlayerFallingAction, "road7th.game.actions.PlayerFallingAction", {
  fields(this: PlayerFallingAction) {
    this._player ??= null;
    this._info ??= null;
    this._target ??= null;
    this._isLiving ??= false;
    this._canIgnore ??= false;
    this._self ??= null;
  },
});
