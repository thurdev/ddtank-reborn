// Gerado de `game/actions/MonsterShootBombAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $m, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { GameLiving } from "../objects/GameLiving";
import { BallManager } from "../../ddt/manager/BallManager";
import { AnimationLevel } from "../animations/AnimationLevel";
import { SimpleBomb } from "../objects/SimpleBomb";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { ActionType } from "../objects/ActionType";
import type { BallInfo } from "../../ddt/data/BallInfo";
import type { CrazyTankSocketEvent } from "../../ddt/events/CrazyTankSocketEvent";
import type { Event } from "@ddt/flash/events/Event";
import type { Bomb } from "../view/Bomb";

export class MonsterShootBombAction extends BaseAction {
  declare _monster: GameLiving;
  declare _bombs: any[];
  declare _isShoot: boolean;
  declare _prepared: boolean;
  declare _prepareAction: string;
  declare _shootInterval: number;
  declare _info: BallInfo;
  declare _event: CrazyTankSocketEvent;
  declare _endAction: string;
  declare _canShootImp: boolean;

  constructor(param1: GameLiving, param2: any[], param3: CrazyTankSocketEvent, param4: number) {
    param4 |= 0;
    super();
    this._monster = param1;
    this._bombs = param2;
    this._event = param3;
    this._prepared = false;
    this._shootInterval = int(param4 / 40);
  }

  prepare(): void {
    this._info = BallManager.findBall(this._bombs[0].Template.ID);
    this._monster.map.requestForFocus(this._monster, AnimationLevel.LOW);
    this._monster.actionMovie.addEventListener(GameLiving.SHOOT_PREPARED, $m(this, "onEventPrepared"));
    this._monster.actionMovie.doAction("shoot", $m(this, "onCallbackPrepared"));
  }

  onEventPrepared(param1: Event): void {
    this.canShoot();
  }

  onCallbackPrepared(): void {
    this.canShoot();
  }

  canShoot(): void {
    this._monster.actionMovie.removeEventListener(GameLiving.SHOOT_PREPARED, $m(this, "onEventPrepared"));
    this._prepared = true;
    this._monster.map.cancelFocus(this._monster);
  }

  execute(): void {
    if (!this._prepared) {
      return;
    }
    if (!this._isShoot) {
      this.executeImp(false);
    }
    else {
      --this._shootInterval;
      if (this._shootInterval <= 0) {
        this._isFinished = true;
        this._event.executed = true;
      }
    }
  }

  executeImp(param1: boolean): void {
    var _loc2_: number = 0;
    var _loc3_: Bomb = null;
    var _loc4_: number = 0;
    var _loc5_: SimpleBomb = null;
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
        _loc5_ = new SimpleBomb(_loc3_, this._monster.info);
        this._monster.map.addPhysical(_loc5_);
        if (param1) {
          _loc5_.bombAtOnce();
        }
      }
    }
  }

}
$class(MonsterShootBombAction, "game.actions.MonsterShootBombAction", {
  fields(this: MonsterShootBombAction) {
    this._monster ??= null;
    this._bombs ??= null;
    this._isShoot ??= false;
    this._prepared ??= false;
    this._prepareAction ??= null;
    this._shootInterval ??= 0;
    this._info ??= null;
    this._event ??= null;
    this._endAction = "";
    this._canShootImp ??= false;
  },
});
