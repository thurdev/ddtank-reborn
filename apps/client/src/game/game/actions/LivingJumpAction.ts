// Gerado de `game/actions/LivingJumpAction.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $m, $pre } from "@ddt/flash/as3";
import { BaseAction } from "./BaseAction";
import { Point } from "@ddt/flash/geom/Point";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { Event } from "@ddt/flash/events/Event";
import { PhysicalObjFocusAnimation } from "../animations/PhysicalObjFocusAnimation";
import { Living } from "../model/Living";
import type { GameLiving } from "../objects/GameLiving";

export class LivingJumpAction extends BaseAction {
  declare _living: GameLiving;
  declare _target: Point;
  declare _speed: number;
  declare _firstExcuted: boolean;
  declare _jumpType: number;
  declare _moveMovie: MovieClip;
  declare _state: number;
  declare _times: number;
  declare _g: number;
  declare _tempSpeed: number;

  constructor(param1: GameLiving, param2: Point, param3: number, param4: number = 0) {
    param3 |= 0; param4 |= 0;
    var $pre__living: GameLiving = null;
    $pre__living = param1;
    var $pre__target: Point = null;
    $pre__target = param2;
    var $pre__speed: number = 0;
    $pre__speed = param3;
    var $pre__jumpType: number = 0;
    $pre__jumpType = param4;
    super(...$pre(new.target, { "_living": $pre__living, "_target": $pre__target, "_speed": $pre__speed, "_jumpType": $pre__jumpType }, []) as []);
  }

  connect(param1: BaseAction): boolean {
    var _loc2_: LivingJumpAction = $as(param1, LivingJumpAction);
    if (_loc2_ && _loc2_._target.y > this._target.y) {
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
      if (this._jumpType == 1) {
        this._living.actionMovie.addEventListener(Event.ENTER_FRAME, $m(this, "__checkMoveMovie"));
      }
    }
    else {
      this.finish();
    }
  }

  __checkMoveMovie(param1: Event): void {
    if (this._living.actionMovie.getChildAt(0)) {
      this._living.actionMovie.removeEventListener(Event.ENTER_FRAME, $m(this, "__checkMoveMovie"));
      this._moveMovie = $as(this._living.actionMovie.getChildAt(0), MovieClip);
      this._moveMovie.gotoAndStop(4);
      this._moveMovie.addFrameScript(4, $m(this, "stopMovie"));
      this._moveMovie.addFrameScript(this._moveMovie.totalFrames - 1, $m(this, "doActionStand"));
    }
  }

  stopMovie(): void {
    this._moveMovie.stop();
  }

  contuineMovie(): void {
    this._moveMovie.addFrameScript(4, null);
    if (this._moveMovie.currentFrame < this._moveMovie.totalFrames) {
      this._moveMovie.gotoAndStop(this._moveMovie.currentFrame + 1);
    }
    this._moveMovie.nextFrame();
  }

  doActionStand(): void {
    this._moveMovie.addFrameScript(this._moveMovie.totalFrames - 1, null);
    this._living.actionMovie.doAction("stand");
  }

  execute(): void {
    if (this._jumpType == 0) {
      this.jumpBass();
    }
    else if (this._jumpType == 1) {
      this.jumpAmortize();
    }
    else {
      this.jumpContinuous();
    }
  }

  jumpAmortize(): void {
    if (this._state > 4) {
      ++this._times;
      this._tempSpeed = this._times * this._times * this._g * 50;
      this.setPoint(-this._tempSpeed);
      if (this._living.info.pos.y - this._target.y >= 0) {
        this._living.info.pos = this._target;
        this._times = -1;
        this.contuineMovie();
        ++this._state;
        if (this._state > 12) {
          this._state = 0;
          this.executeAtOnce();
        }
      }
      else {
        this._moveMovie.gotoAndStop(6);
      }
    }
    else if (this._living.info.pos.y - this._target.y < -(this._speed * 2)) {
      this._state += 1;
      this._times = 0;
      this._moveMovie.gotoAndStop(5);
    }
    else {
      this._tempSpeed = this._speed * 1.5 - this._times * this._g;
      if (this._tempSpeed < this._speed / 2) {
        this._tempSpeed = this._speed / 2;
      }
      this.setPoint(this._tempSpeed);
    }
  }

  jumpContinuous(): void {
    this._speed = 20;
    if (this._state == 25) {
      --this._times;
      this.setPoint(-this._speed / 2);
      if (this._times <= 3) {
        this._state = 0;
        this._times = 0;
        if (this._living.info.pos.y <= this._target.y) {
          this.executeAtOnce();
        }
      }
    }
    else if (this._state == 24) {
      ++this._times;
      this.setPoint(this._speed + 1);
      if (this._times >= 5) {
        this._state = 25;
      }
    }
    else {
      ++this._state;
    }
  }

  setPoint(param1: number): void {
    param1 = +param1;
    this._living.info.pos = new Point(this._target.x, this._living.info.pos.y - param1);
    this._living.map.animateSet.addAnimation(new PhysicalObjFocusAnimation(this._living, 25, -150));
  }

  jumpBass(): void {
    if (this._living.info.pos.y - this._target.y <= this._speed) {
      this.executeAtOnce();
    }
    else {
      this.setPoint(this._speed);
    }
  }

  executeAtOnce(): void {
    super.executeAtOnce();
    this._living.info.pos = this._target;
    if (this._living.actionMovie) {
      if (this._living.actionMovie.currentAction == Living.STAND_ACTION) {
        this._living.info.doDefaultAction();
      }
    }
    this.finish();
  }

  finish(): void {
    this._living.stopMoving();
    this._isFinished = true;
  }

}
$class(LivingJumpAction, "game.actions.LivingJumpAction", {
  fields(this: LivingJumpAction) {
    this._living ??= null;
    this._target ??= null;
    this._speed ??= 0;
    this._firstExcuted = true;
    this._jumpType ??= 0;
    this._moveMovie ??= null;
    this._state = 0;
    this._times = 0;
    this._g = 0.04;
    this._tempSpeed = 0;
  },
});
