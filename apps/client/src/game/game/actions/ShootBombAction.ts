// Gerado de `game/actions/ShootBombAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { BallManager } from "../../ddt/manager/BallManager";
import { GameCharacter } from "../../ddt/view/character/GameCharacter";
import { GameLocalPlayer } from "../objects/GameLocalPlayer";
import { LocalPlayer } from "../model/LocalPlayer";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ActionType } from "../objects/ActionType";
import { EquipType } from "../../ddt/data/EquipType";
import { SkillBomb } from "../objects/SkillBomb";
import { SimpleBomb } from "../objects/SimpleBomb";
import type { GamePlayer } from "../objects/GamePlayer";
import type { PlayerAction } from "../../ddt/command/PlayerAction";
import type { BallInfo } from "../../ddt/data/BallInfo";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { Bomb } from "../view/Bomb";
import type { BaseBomb } from "../../phy/bombs/BaseBomb";

export class ShootBombAction extends BaseAction {
  declare _player: GamePlayer;
  declare _showAction: PlayerAction;
  declare _hideAction: PlayerAction;
  declare _bombs: any[];
  declare _isShoot: boolean;
  declare _shootInterval: number;
  declare _info: BallInfo;
  declare _event: CrazyTankSocketEvent;

  constructor(param1: GamePlayer, param2: any[], param3: CrazyTankSocketEvent, param4: number) {
    param4 |= 0;
    super();
    this._player = param1;
    this._bombs = param2;
    this._event = param3;
    this._shootInterval = param4;
    this._event.executed = false;
  }

  prepare(): void {
    if (this._isPrepare) {
      return;
    }
    this._isPrepare = true;
    if (this._player == null || this._player.body == null || this._player.player == null) {
      this.finish();
      return;
    }
    this._info = BallManager.findBall(this._player.player.currentBomb);
    this._showAction = this._info.ActionType == 0 ? GameCharacter.THROWS : GameCharacter.SHOT;
    this._hideAction = this._info.ActionType == 0 ? GameCharacter.HIDETHROWS : GameCharacter.HIDEGUN;
    if (this._player.isLiving) {
      this._player.body.doAction(this._showAction);
      if (this._player.weaponMovie) {
        this._player.weaponMovie.visible = true;
        this._player.setWeaponMoiveActionSyc("shot");
        this._player.body.WingState = GameCharacter.GAME_WING_SHOOT;
      }
    }
  }

  execute(): void {
    if (this._player == null || this._player.body == null || this._player.body.currentAction == null) {
      this.finish();
      return;
    }
    if (this._player.body.currentAction != this._showAction) {
      if (this._player.weaponMovie) {
        this._player.weaponMovie.visible = false;
      }
      this._player.body.WingState = GameCharacter.GAME_WING_WAIT;
    }
    if (!this._isShoot) {
      if (!this._player.body.actionPlaying() || this._player.body.currentAction != this._showAction) {
        this.executeImp(false);
      }
    }
    else {
      --this._shootInterval;
      if (this._shootInterval <= 0) {
        if (this._player.body.currentAction == this._showAction) {
          if (this._player.isLiving) {
            this._player.body.doAction(this._hideAction);
          }
          if (this._player.weaponMovie) {
            this._player.setWeaponMoiveActionSyc("end");
          }
          this._player.body.WingState = GameCharacter.GAME_WING_WAIT;
        }
        this.finish();
      }
    }
  }

  setSelfShootFinish(): void {
    if (!this._player.isExist) {
      return;
    }
    if (!this._player.info.isSelf) {
      return;
    }
    if ((this._player as GameLocalPlayer).shootOverCount >= (this._player.info as LocalPlayer).shootCount) {
      (this._player as GameLocalPlayer).shootOverCount = (this._player.info as LocalPlayer).shootCount;
    }
    else {
      ++(this._player as GameLocalPlayer).shootOverCount;
    }
  }

  finish(): void {
    this._isFinished = true;
    this._event.executed = true;
    this.setSelfShootFinish();
  }

  executeImp(param1: boolean): void {
    var _loc2_: number = 0;
    var _loc3_: Bomb = null;
    var _loc4_: number = 0;
    var _loc5_: BaseBomb = null;
    if (!this._isShoot) {
      this._isShoot = true;
      SoundManager.instance.play(this._info.ShootSound);
      _loc2_ = 0;
      while (_loc2_ < this._bombs.length) {
        _loc4_ = 0;
        while (_loc4_ < this._bombs[_loc2_].Actions.length) {
          if (this._bombs[_loc2_].Actions[_loc4_].type == ActionType.KILL_PLAYER) {
            this._bombs.unshift(this._bombs.splice(_loc2_, 1)[0]);
            break;
          }
          _loc4_++;
        }
        _loc2_++;
      }
      for (_loc3_ of $each(this._bombs)) {
        if (_loc3_.Template.ID == EquipType.LaserBomdID) {
          _loc5_ = new SkillBomb(_loc3_, this._player.info);
        }
        else {
          _loc5_ = new SimpleBomb(_loc3_, this._player.info, this._player.player.currentWeapInfo.refineryLevel);
        }
        this._player.map.addPhysical(_loc5_);
        if (param1) {
          _loc5_.bombAtOnce();
        }
      }
    }
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this.executeImp(true);
  }

}
$class(ShootBombAction, "game.actions.ShootBombAction", {
  fields(this: ShootBombAction) {
    this._player ??= null;
    this._showAction ??= null;
    this._hideAction ??= null;
    this._bombs ??= null;
    this._isShoot ??= false;
    this._shootInterval ??= 0;
    this._info ??= null;
    this._event ??= null;
  },
});
