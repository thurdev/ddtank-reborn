// Gerado de `road7th/game/actions/PrepareShootAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { GameCharacter } from "../object/GameCharacter";
import { BallManager } from "../../manager/BallManager";
import type { GameLocalPlayer } from "../object/GameLocalPlayer";
import type { PlayerAction } from "./PlayerAction";

export class PrepareShootAction extends BaseAction {
  declare _player: GameLocalPlayer;
  declare _actionType: PlayerAction;

  static hasDoSkillAnimation: boolean = false;

  constructor(player: GameLocalPlayer) {
    super();
    this._player = player;
  }

  connect(action: BaseAction): boolean {
    return $is(action, PrepareShootAction);
  }

  prepare(): void {
    if (this._player.isLiving) {
      this._actionType = GameCharacter.SHOWGUN;
      if ((this._player.localPlayer.skill >= 0 || this._player.localPlayer.isSpecialSkill) && !PrepareShootAction.hasDoSkillAnimation) {
        PrepareShootAction.hasDoSkillAnimation = true;
        this._player.map.spellKill(this._player);
      }
      this._player.weaponMovie = BallManager.createShootMovieMovie(this._player.localPlayer.currentBomb);
      this._player.body.doAction(this._actionType);
      if (Boolean(this._player.weaponMovie)) {
        this._player.weaponMovie.visible = true;
        this._player.setWeaponMoiveActionSyc("start");
      }
    }
    else {
      this._isFinished = true;
    }
  }

  execute(): void {
    if (this._player == null || this._player.body == null || this._player.body.currentAction == null) {
      this._isFinished = true;
      return;
    }
    if (this._player.body.currentAction != this._actionType) {
      if (Boolean(this._player.weaponMovie)) {
        this._player.weaponMovie.visible = false;
      }
    }
    if (!this._player.body.actionPlaying() || this._player.body.currentAction != this._actionType) {
      this._player.localPlayer.isShootPrepared = true;
      this._isFinished = true;
    }
  }

}
$class(PrepareShootAction, "road7th.game.actions.PrepareShootAction", {
  fields(this: PrepareShootAction) {
    this._player ??= null;
    this._actionType ??= null;
  },
});
