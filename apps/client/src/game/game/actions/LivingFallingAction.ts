// Gerado de `game/actions/LivingFallingAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $pre, int } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { Point } from "@ddt/flash/geom/Point";
import { ShockMapAnimation } from "../animations/ShockMapAnimation";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { BaseSetCenterAnimation } from "../animations/BaseSetCenterAnimation";
import { Living } from "../model/Living";
import type { GameLiving } from "../objects/GameLiving";

export class LivingFallingAction extends BaseAction {
  declare _living: GameLiving;
  declare _target: Point;
  declare _speed: number;
  declare _fallType: number;
  declare _firstExcuted: boolean;
  declare _acceleration: number;
  declare _state: number;
  declare _times: number;
  declare _tempSpeed: number;
  declare _g: number;
  declare _maxY: number;

  constructor(param1: GameLiving, param2: Point, param3: number, param4: number = 0) {
    param3 |= 0; param4 |= 0;
    var $pre__living: GameLiving = null;
    $pre__living = param1;
    var $pre__target: Point = null;
    $pre__target = param2;
    var $pre__speed: number = 0;
    $pre__speed = param3;
    var $pre__fallType: number = 0;
    $pre__fallType = param4;
    super(...$pre(new.target, { "_living": $pre__living, "_target": $pre__target, "_speed": $pre__speed, "_fallType": $pre__fallType }, []) as []);
  }

  connect(param1: BaseAction): boolean {
    var _loc2_: LivingFallingAction = $as(param1, LivingFallingAction);
    if (_loc2_ && _loc2_._target.y < this._target.y) {
      return true;
    }
    return false;
  }

  prepare(): void {
    if (this._isPrepare) {
      return;
    }
    this._isPrepare = true;
    super.prepare();
    if (this._living.isLiving) {
      if (this._living.x == this._target.x) {
        this._living.startMoving();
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
    if (this._fallType == 0) {
      this.executeImp();
    }
    else if (this._fallType == 2) {
      this.executeImpShock();
    }
    else {
      this.fallingAmortize();
    }
  }

  fallingAmortize(): void {
    if (this._state == 0) {
      ++this._times;
      this._tempSpeed = int(this._speed * 1.5 * (1 - this._times * 0.1));
      if (this._tempSpeed < 0) {
        this._tempSpeed = 0;
      }
      this.setPoint(-this._tempSpeed);
      if (this._times > 4) {
        this._state = 1;
        this._times = 0;
        this._maxY = this._living.info.pos.y;
      }
    }
    else if (this._state > 15) {
      ++this._times;
      this._tempSpeed = this._speed + this._times * 10;
      if (this._target.y == this._living.info.pos.y) {
        this.executeAtOnce();
        this._times = 0;
        this._tempSpeed = 0;
        this._living.map.animateSet.addAnimation(new ShockMapAnimation(this._living, 25, 10));
        SoundManager.instance.play("078");
        return;
      }
      this.setPoint(this._tempSpeed);
      if (this._target.y - this._living.info.pos.y < this._speed) {
        this._living.info.pos = this._target;
      }
    }
    else {
      ++this._state;
      this._living.info.pos = new Point(this._living.info.pos.x, this._maxY);
      this._living.map.animateSet.addAnimation(new BaseSetCenterAnimation(this._living.x, this._living.y - 150, 1, true));
    }
  }

  executeImp(): void {
    if (this._target.y - this._living.info.pos.y <= this._speed) {
      this.executeAtOnce();
    }
    else {
      this.setPoint(this._speed);
    }
  }

  executeImpShock(): void {
    if (this._target.y - this._living.info.pos.y <= this._speed) {
      this.executeAtOnce();
      this._living.map.animateSet.addAnimation(new ShockMapAnimation(this._living, 25, 10));
      SoundManager.instance.play("078");
    }
    else {
      this.setPoint(this._speed);
    }
  }

  setPoint(param1: number): void {
    param1 = +param1;
    this._living.info.pos = new Point(this._target.x, this._living.info.pos.y + param1);
    this._living.map.animateSet.addAnimation(new BaseSetCenterAnimation(this._living.x, this._living.y - 150, 1, true));
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this._living.info.pos = this._target;
    if (this._living.actionMovie) {
      if (this._living.actionMovie.currentAction == Living.STAND_ACTION) {
        this._living.info.doDefaultAction();
      }
    }
    if (this._living.map.IsOutMap(this._target.x, this._target.y)) {
      this._living.info.die();
    }
    this.finish();
  }

  finish(): void {
    this._living.stopMoving();
    this._isFinished = true;
  }

}
$class(LivingFallingAction, "game.actions.LivingFallingAction", {
  fields(this: LivingFallingAction) {
    this._living ??= null;
    this._target ??= null;
    this._speed ??= 0;
    this._fallType ??= 0;
    this._firstExcuted = true;
    this._acceleration = 20;
    this._state = 0;
    this._times = 0;
    this._tempSpeed = 0;
    this._g = 0.04;
    this._maxY ??= NaN;
  },
});
