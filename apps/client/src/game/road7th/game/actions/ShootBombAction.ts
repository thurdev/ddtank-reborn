// Gerado de `road7th/game/actions/ShootBombAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { Bomb } from "../model/Bomb";
import { GameCharacter } from "../object/GameCharacter";
import { SoundManager } from "../../manager/SoundManager";
import { SimpleBomb } from "../object/SimpleBomb";
import type { GameLocalPlayer } from "../object/GameLocalPlayer";
import type { PlayerAction } from "./PlayerAction";

export class ShootBombAction extends BaseAction {
  declare _player: GameLocalPlayer;
  declare _showAction: PlayerAction;
  declare _hideAction: PlayerAction;
  declare _bombs: Bomb[];
  declare _isShoot: boolean;
  declare _shootInterval: number;

  constructor(player: GameLocalPlayer, bombs: Bomb[], interval: number = 8000) {
    interval |= 0;
    super();
    this._player = player;
    this._bombs = bombs;
    this._shootInterval = interval;
  }

  prepare(): void {
    if (this._isPrepare) {
      return;
    }
    this._isPrepare = true;
    if (this._player == null || this._player.body == null || this._player.localPlayer == null) {
      this.finish();
      return;
    }
    this._showAction = GameCharacter.THROWS;
    this._hideAction = GameCharacter.HIDETHROWS;
    if (this._player.isLiving) {
      this._player.body.doAction(this._showAction);
      if (Boolean(this._player.weaponMovie)) {
        this._player.weaponMovie.visible = true;
        this._player.setWeaponMoiveActionSyc("shot");
      }
    }
  }

  execute(): void {
    if (this._player == null || this._player.body == null || this._player.body.currentAction == null) {
      this.finish();
      return;
    }
    if (this._player.body.currentAction != this._showAction) {
      if (Boolean(this._player.weaponMovie)) {
        this._player.weaponMovie.visible = false;
      }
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
          if (Boolean(this._player.weaponMovie)) {
            this._player.setWeaponMoiveActionSyc("end");
          }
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
    if (this._player.localPlayer.shootOverCount > this._player.localPlayer.shootCount) {
      this._player.localPlayer.shootOverCount = this._player.localPlayer.shootCount;
    }
    else if (this._player.localPlayer.shootOverCount == this._player.localPlayer.shootCount) {
      this._player.localPlayer.shootOverCount = this._player.localPlayer.shootCount;
      this._player.localPlayer.shooting = false;
    }
    else {
      ++this._player.localPlayer.shootOverCount;
    }
  }

  finish(): void {
    this._isFinished = true;
    this.setSelfShootFinish();
  }

  executeImp(fastModel: boolean): void {
    var bombPt: any = null;
    var bombInfo: any = null;
    var bomb: any = null;
    if (!this._isShoot) {
      this._isShoot = true;
      this._player.localPlayer.shooting = true;
      SoundManager.instance.play((this._bombs[0] as Bomb).Template.ShootSound);
      for (bombInfo of $each(this._bombs)) {
        bombPt = this._player.shootPoint();
        bombInfo.X = bombPt.x;
        bombInfo.Y = bombPt.y;
        bomb = new SimpleBomb(bombInfo, this._player.info);
        this._player.map.addPhysical(bomb);
        bomb.startMoving();
      }
    }
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this.executeImp(true);
  }

}
$class(ShootBombAction, "road7th.game.actions.ShootBombAction", {
  fields(this: ShootBombAction) {
    this._player ??= null;
    this._showAction ??= null;
    this._hideAction ??= null;
    this._bombs ??= null;
    this._isShoot ??= false;
    this._shootInterval ??= 0;
  },
});
