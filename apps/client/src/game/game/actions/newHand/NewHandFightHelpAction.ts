// Gerado de `game/actions/newHand/NewHandFightHelpAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, int } from "@ddt/flash/as3";
import { BaseNewHandFightHelpAction } from "./BaseNewHandFightHelpAction";
import { Player } from "../../model/Player";
import { GameManager } from "../../GameManager";
import { Bomb } from "../../view/Bomb";
import type { LocalPlayer } from "../../model/LocalPlayer";
import type { MapView } from "../../view/map/MapView";
import type { Living } from "../../model/Living";

export class NewHandFightHelpAction extends BaseNewHandFightHelpAction {
  declare _player: LocalPlayer;
  declare _enemyPlayer: Player;
  declare _bombs: any[];
  declare _shootOverCount: number;
  declare _map: MapView;

  constructor(param1: LocalPlayer, param2: number, param3: MapView) {
    param2 |= 0;
    super();
    this._player = param1;
    this._bombs = this._player.lastFireBombs;
    this._shootOverCount = param2;
    this._map = param3;
  }

  prepare(): void {
    super.prepare();
    if (!this.isInNewHandRoom) {
      this._isFinished = true;
      return;
    }
    this._enemyPlayer = this.getNewHandEnemy();
    if (!this._enemyPlayer || !this._player.isLiving || !this._gameInfo) {
      this._isFinished = true;
    }
    else if (this._gameInfo.currentLiving != this._player && this._shootOverCount > 0) {
      this._isFinished = false;
    }
    else if (this._gameInfo.currentLiving == this._player) {
      this._player.NewHandEnemyBlood = this._enemyPlayer.blood;
      this._player.NewHandEnemyIsFrozen = this._enemyPlayer.isFrozen;
      this._player.NewHandSelfBlood = this._player.blood;
      this._isFinished = true;
    }
    else {
      this._isFinished = true;
    }
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    if (!this._player || !this._gameInfo || !this._map || !this._enemyPlayer) {
      return;
    }
    if (this.checkShootDirection()) {
      return;
    }
    if (this.checkShootOutMap()) {
      return;
    }
    if (this.checkHurtEnemy()) {
      return;
    }
  }

  execute(): void {
    super.execute();
    this._player = null;
    this._bombs = null;
    this._gameInfo = null;
    this._map = null;
    this._enemyPlayer = null;
  }

  getNewHandEnemy(): Player {
    var _loc1_: Living = null;
    for (_loc1_ of $each(GameManager.Instance.Current.livings)) {
      if (_loc1_.isPlayer() && _loc1_.isLiving && _loc1_ != this._player) {
        return $as(_loc1_, Player);
      }
    }
    return null;
  }

  checkShootDirection(): boolean {
    var _loc1_: Bomb = this.getRecentBomb();
    if (_loc1_ == null || _loc1_.Template.ID == Bomb.FLY_BOMB) {
      return false;
    }
    var _loc2_: number = this._enemyPlayer.pos.x > this._player.pos.x ? int(int(1)) : int(int(-1));
    var _loc3_: number = _loc1_.target.x >= _loc1_.X ? int(int(1)) : int(int(-1));
    if (_loc2_ != _loc3_) {
      this.showFightTip("tank.trainer.fightAction.newHandTip1");
      return true;
    }
    return false;
  }

  checkShootOutMap(): boolean {
    var _loc1_: Bomb = null;
    for (_loc1_ of $each(this._bombs)) {
      if (_loc1_.Template.ID != 64 && this._map.IsOutMap(_loc1_.target.x, _loc1_.target.y)) {
        ++this._player.NewHandHurtEnemyCounter;
        this.checkHurtEnemy(false);
        this.showFightTip("tank.trainer.fightAction.newHandTip2");
        return true;
      }
    }
    return false;
  }

  checkHurtSelf(): boolean {
    var _loc1_: number = this._player.NewHandSelfBlood > 0 ? int(int(this._player.NewHandSelfBlood)) : int(int(this._player.maxBlood));
    if (_loc1_ > this._player.blood) {
      ++this._player.NewHandHurtSelfCounter;
      if (this._player.NewHandHurtSelfCounter > 0) {
        this.showFightTip("tank.trainer.fightAction.newHandTip4");
        return true;
      }
    }
    else {
      this._player.NewHandHurtSelfCounter = 0;
    }
    return false;
  }

  getRecentBomb(): Bomb {
    var _loc2_: Bomb = null;
    var _loc3_: Bomb = null;
    var _loc4_: number = 0;
    var _loc1_: number = -1;
    for (_loc3_ of $each(this._bombs)) {
      _loc4_ = _loc3_.Template.ID;
      if (_loc3_ && (_loc4_ != 64 && _loc4_ != Bomb.FLY_BOMB && _loc4_ != Bomb.FREEZE_BOMB) && (_loc1_ == -1 || Math.abs(_loc3_.target.x - this._enemyPlayer.pos.x) < _loc1_)) {
        _loc1_ = int(Math.abs(_loc3_.target.x - this._enemyPlayer.pos.x));
        _loc2_ = _loc3_;
      }
    }
    return _loc2_;
  }

  checkHurtEnemy(param1: boolean = true): boolean {
    var _loc2_: Bomb = null;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (this._player.NewHandEnemyBlood > this._enemyPlayer.blood || this._player.NewHandEnemyIsFrozen && !this._enemyPlayer.isFrozen) {
      this._player.NewHandHurtEnemyCounter = 0;
    }
    else {
      _loc2_ = this.getRecentBomb();
      if (_loc2_ == null) {
        return false;
      }
      ++this._player.NewHandHurtEnemyCounter;
      if (this._player.NewHandHurtEnemyCounter > 1) {
        _loc3_ = this._enemyPlayer.pos.x > this._player.pos.x ? int(int(1)) : int(int(-1));
        _loc4_ = _loc2_.target.x > this._enemyPlayer.pos.x ? int(int(1)) : int(int(-1));
        if (param1) {
          this.showFightTip("tank.trainer.fightAction.newHandTip3" + (_loc3_ == _loc4_ ? "Small" : "Large"));
        }
        return true;
      }
    }
    return false;
  }

}
$class(NewHandFightHelpAction, "game.actions.newHand.NewHandFightHelpAction", {
  fields(this: NewHandFightHelpAction) {
    this._player ??= null;
    this._enemyPlayer ??= null;
    this._bombs ??= null;
    this._shootOverCount ??= 0;
    this._map ??= null;
  },
});
