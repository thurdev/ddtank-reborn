// Gerado de `game/actions/PrepareShootAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { BallManager } from "../../ddt/manager/BallManager";
import { GameCharacter } from "../../ddt/view/character/GameCharacter";
import { GameManager } from "../GameManager";
import { RoomInfo } from "../../room/model/RoomInfo";
import { GameLocalPlayer } from "../objects/GameLocalPlayer";
import { SharedManager } from "../../ddt/manager/SharedManager";
import type { GamePlayer } from "../objects/GamePlayer";
import type { PlayerAction } from "../../ddt/command/PlayerAction";
import type { PetSkillTemplateInfo } from "../../pet/date/PetSkillTemplateInfo";
import type { BallInfo } from "../../ddt/data/BallInfo";

export class PrepareShootAction extends BaseAction {
  declare _player: GamePlayer;
  declare _actionType: PlayerAction;
  declare _hasDonePrepareAction: boolean;
  declare _skill: PetSkillTemplateInfo;
  declare _petMovieOver: boolean;

  static hasDoSkillAnimation: boolean = false;

  constructor(param1: GamePlayer) {
    super();
    this._player = param1;
  }

  connect(param1: BaseAction): boolean {
    return $is(param1, PrepareShootAction);
  }

  prepare(): void {
    var _loc1_: PetSkillTemplateInfo = null;
    if (this._player.player && this._player.isLiving) {
      if (this._player.UsedPetSkill.length > 0 && this._player.UsedPetSkill.list[0].BallType == 1) {
        _loc1_ = this._player.UsedPetSkill.list[0];
        this._skill = _loc1_;
        this._petMovieOver = false;
        this._player.usePetSkill(_loc1_, $m(this, "finishPetMovie"));
      }
      else {
        this.doPrepareToShootAction();
      }
    }
    else {
      this._isFinished = true;
    }
  }

  finishPetMovie(): void {
    this.doPrepareToShootAction();
    this._petMovieOver = true;
    this._player.hidePetMovie();
  }

  doPrepareToShootAction(): void {
    this._hasDonePrepareAction = true;
    var _loc1_: BallInfo = BallManager.findBall(this._player.player.currentBomb);
    this._actionType = _loc1_.ActionType == 0 ? GameCharacter.SHOWTHROWS : GameCharacter.SHOWGUN;
    if (GameManager.Instance.Current.roomType != RoomInfo.ACTIVITY_DUNGEON_ROOM || $is(this._player, GameLocalPlayer)) {
      if ((this._player.player.skill >= 0 || this._player.player.isSpecialSkill) && SharedManager.Instance.showParticle && !PrepareShootAction.hasDoSkillAnimation) {
        PrepareShootAction.hasDoSkillAnimation = true;
        this._player.map.spellKill(this._player);
      }
    }
    this._player.weaponMovie = BallManager.createShootMovieMovie(this._player.player.currentBomb);
    this._player.body.doAction(this._actionType);
    if (this._player.weaponMovie) {
      this._player.weaponMovie.visible = true;
      this._player.setWeaponMoiveActionSyc("start");
      this._player.body.WingState = GameCharacter.GAME_WING_SHOOT;
    }
  }

  execute(): void {
    if (!this._petMovieOver) {
      return;
    }
    if (this._hasDonePrepareAction && (this._player == null || this._player.body == null || this._player.body.currentAction == null)) {
      this._isFinished = true;
      return;
    }
    if (this._player.body.currentAction != this._actionType) {
      if (this._player.weaponMovie) {
        this._player.weaponMovie.visible = false;
      }
      this._player.body.WingState = GameCharacter.GAME_WING_WAIT;
    }
    if (this._hasDonePrepareAction && (!this._player.map.isPlayingMovie && (!this._player.body.actionPlaying() || this._player.body.currentAction != this._actionType))) {
      this._player.isShootPrepared = true;
      this._isFinished = true;
    }
  }

}
$class(PrepareShootAction, "game.actions.PrepareShootAction", {
  fields(this: PrepareShootAction) {
    this._player ??= null;
    this._actionType ??= null;
    this._hasDonePrepareAction ??= false;
    this._skill ??= null;
    this._petMovieOver = true;
  },
});
