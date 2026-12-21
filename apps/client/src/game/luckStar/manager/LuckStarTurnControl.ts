// Gerado de `luckStar/manager/LuckStarTurnControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { TurnSoundControl } from "../../ddt/view/roulette/TurnSoundControl";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import type { LuckStarCell } from "../cell/LuckStarCell";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class LuckStarTurnControl extends EventDispatcher {
  declare _goodsList: LuckStarCell[];
  declare _sound: TurnSoundControl;
  declare _delay: any[];
  declare _moveTime: any[];
  declare _nowDelayTime: number;
  declare _turnTypeTimeSum: number;
  declare _timer: Timer;
  declare _turnType: number;
  declare _stepTime: number;
  declare _isStopTurn: boolean;
  declare _selectedGoodsNumber: number;
  declare _moderationNumber: number;
  declare _startModerationNumber: number;
  declare _turnStop: boolean;
  declare _sparkleNumber: number;
  declare _turnContinue: boolean;

  static readonly SPEEDUP_RATE: number = -60;
  static readonly SPEEDDOWN_RATE: number = 40;
  static readonly PLAY_SOUNDTHREESTEP_NUMBER: number = 14;
  static readonly TURNCOMPLETE: string = "turn_complete";
  static readonly TYPE_SPEED_UP: number = 1;
  static readonly TYPE_SPEED_UNCHANGE: number = 2;
  static readonly TYPE_SPEED_DOWN: number = 3;
  static readonly SHADOW_NUMBER: number = 3;
  static readonly DOWN_SUB_SHADOW_BOL: number = 9;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this.init();
  }

  init(): void {
    this._timer = new Timer(100, 1);
    this._timer.stop();
    this._sound = new TurnSoundControl();
  }

  __onTimerComplete(param1: TimerEvent): void {
    this._updateTurnType(this.nowDelayTime);
    this.nowDelayTime += this._stepTime;
    this._nextNode();
    this._startTimer(this.nowDelayTime);
  }

  _nextNode(): void {
    if (!this._isStopTurn) {
      this.sparkleNumber += 1;
      this._goodsList[this.sparkleNumber].setSparkle();
      this._clearPrevSelct(this.sparkleNumber, this.prevSelected);
      if (this.nowDelayTime > LuckStarTurnControl.SPEEDDOWN_RATE && this.turnType == LuckStarTurnControl.TYPE_SPEED_UP) {
        this._sound.stop();
        this._sound.playOneStep();
      }
      else if (this.turnType == LuckStarTurnControl.TYPE_SPEED_DOWN && this._moderationNumber <= LuckStarTurnControl.PLAY_SOUNDTHREESTEP_NUMBER) {
        this._sound.stop();
        this._sound.playThreeStep(this._moderationNumber);
      }
      else {
        this._sound.playSound();
      }
    }
  }

  _updateTurnType(param1: number): void {
    param1 |= 0;
    switch (this.turnType) {
      case LuckStarTurnControl.TYPE_SPEED_UP:
        if (param1 <= this._delay[1]) {
          this.turnType = LuckStarTurnControl.TYPE_SPEED_UNCHANGE;
        }
        break;
      case LuckStarTurnControl.TYPE_SPEED_UNCHANGE:
        if (this._turnTypeTimeSum >= this._moveTime[0] && this._sparkleNumber == this._startModerationNumber) {
          this.turnType = LuckStarTurnControl.TYPE_SPEED_DOWN;
        }
        break;
      case LuckStarTurnControl.TYPE_SPEED_DOWN:
        --this._moderationNumber;
        if (this._moderationNumber <= 0) {
          this.turnComplete();
        }
    }
  }

  _clearPrevSelct(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: number = 0;
    var _loc3_: number = param1 - param2 < 0 ? int(param1 - param2 + this._goodsList.length) : int(param1 - param2);
    if (_loc3_ == 1) {
      this._goodsList[param2].selected = false;
    }
    else {
      _loc4_ = param1 - 1 < 0 ? int(param1 - 1 + this._goodsList.length) : int(param1 - 1);
      this._goodsList[_loc4_].setGreep();
      this._goodsList[param2].selected = false;
    }
  }

  turn(param1: LuckStarCell[], param2: number): void {
    param2 |= 0;
    this.turnType = LuckStarTurnControl.TYPE_SPEED_UP;
    this._goodsList = param1;
    this.selectedGoodsNumber = param2;
    this.startTurn();
    this._startTimer(this.nowDelayTime);
  }

  set turnContinue(param1: boolean) {
    this._turnContinue = param1;
  }

  get turnContinue(): boolean {
    return this._turnContinue;
  }

  startTurn(): void {
    this._isStopTurn = false;
    this._turnStop = false;
    --this.sparkleNumber;
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onTimerComplete"));
  }

  stopTurn(): void {
    this._turnStop = true;
    this._turnContinue = false;
  }

  turnComplete(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._goodsList.length) {
      this._goodsList[_loc1_].selected = false;
      _loc1_++;
    }
    this._isStopTurn = true;
    this._timer.stop();
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onTimerComplete"));
    this.dispatchEvent(new Event(LuckStarTurnControl.TURNCOMPLETE));
  }

  _startTimer(param1: number): void {
    param1 |= 0;
    if (!this._isStopTurn) {
      this._timer.delay = param1;
      this._timer.reset();
      this._timer.start();
    }
  }

  set nowDelayTime(param1: number) {
    param1 |= 0;
    this._turnTypeTimeSum += this._nowDelayTime;
    this._nowDelayTime = param1;
  }

  set turnType(param1: number) {
    param1 |= 0;
    this._turnType = param1;
    this._turnTypeTimeSum = 0;
    switch (this._turnType) {
      case LuckStarTurnControl.TYPE_SPEED_UP:
        this._nowDelayTime = int(this._delay[0]);
        this._stepTime = LuckStarTurnControl.SPEEDUP_RATE;
        break;
      case LuckStarTurnControl.TYPE_SPEED_UNCHANGE:
        this._nowDelayTime = int(this._delay[1]);
        this._stepTime = 0;
        break;
      case LuckStarTurnControl.TYPE_SPEED_DOWN:
        this._nowDelayTime = int(this._delay[1]);
        this._stepTime = LuckStarTurnControl.SPEEDDOWN_RATE;
    }
  }

  set selectedGoodsNumber(param1: number) {
    param1 |= 0;
    this._selectedGoodsNumber = param1;
    this._moderationNumber = (this._delay[2] - this._delay[1]) / LuckStarTurnControl.SPEEDDOWN_RATE;
    var _loc2_: number = int(this._selectedGoodsNumber - this._moderationNumber);
    while (_loc2_ < 0) {
      _loc2_ += this._goodsList.length;
    }
    this._startModerationNumber = _loc2_;
  }

  set sparkleNumber(param1: number) {
    param1 |= 0;
    this._sparkleNumber = param1;
    if (this._sparkleNumber >= this._goodsList.length) {
      this._sparkleNumber = 0;
    }
  }

  get prevSelected(): number {
    var _loc2_: number = 0;
    var _loc1_: number = 0;
    switch (this._turnType) {
      case LuckStarTurnControl.TYPE_SPEED_UP:
        _loc1_ = this.sparkleNumber == 0 ? int(this._goodsList.length - 1) : int(this._sparkleNumber - 1);
        break;
      case LuckStarTurnControl.TYPE_SPEED_UNCHANGE:
        _loc1_ = this.sparkleNumber - LuckStarTurnControl.SHADOW_NUMBER < 0 ? int(this.sparkleNumber - LuckStarTurnControl.SHADOW_NUMBER + this._goodsList.length) : int(this.sparkleNumber - LuckStarTurnControl.SHADOW_NUMBER);
        break;
      case LuckStarTurnControl.TYPE_SPEED_DOWN:
        if (this._moderationNumber > LuckStarTurnControl.DOWN_SUB_SHADOW_BOL) {
          _loc1_ = this.sparkleNumber - LuckStarTurnControl.SHADOW_NUMBER < 0 ? int(this.sparkleNumber - LuckStarTurnControl.SHADOW_NUMBER + this._goodsList.length) : int(this.sparkleNumber - LuckStarTurnControl.SHADOW_NUMBER);
        }
        else {
          _loc2_ = this._moderationNumber >= 7 ? int(this._moderationNumber - 6) : int(1);
          _loc1_ = this.sparkleNumber - _loc2_ < 0 ? int(this.sparkleNumber - _loc2_ + this._goodsList.length) : int(this._sparkleNumber - _loc2_);
          if (this._moderationNumber >= 8) {
            this._goodsList[_loc1_ + 1 >= this._goodsList.length ? 0 : _loc1_ + 1].selected = false;
          }
        }
    }
    return _loc1_;
  }

  get turnType(): number {
    return this._turnType;
  }

  get nowDelayTime(): number {
    return this._nowDelayTime;
  }

  get sparkleNumber(): number {
    return int(this._sparkleNumber);
  }

  get isTurn(): boolean {
    return !this._isStopTurn;
  }

  dispose(): void {
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__onTimerComplete"));
      this._timer = null;
    }
    if (this._sound) {
      this._sound.dispose();
      this._sound = null;
    }
  }

}
$class(LuckStarTurnControl, "luckStar.manager.LuckStarTurnControl", {
  fields(this: LuckStarTurnControl) {
    this._goodsList ??= null;
    this._sound ??= null;
    this._delay ??= null;
    this._moveTime ??= null;
    this._nowDelayTime = 1000;
    this._turnTypeTimeSum = 0;
    this._timer ??= null;
    this._turnType = 0;
    this._stepTime ??= 0;
    this._isStopTurn = true;
    this._selectedGoodsNumber ??= NaN;
    this._moderationNumber ??= NaN;
    this._startModerationNumber ??= NaN;
    this._turnStop ??= false;
    this._sparkleNumber ??= NaN;
    this._turnContinue ??= false;
    this._delay = [300, 30, 500];
    this._moveTime = [1000, 2000];
  },
  describe: "a:turnContinue:Boolean:readwrite;a:nowDelayTime:int:readwrite;a:turnType:int:readwrite;a:selectedGoodsNumber:int:writeonly;a:sparkleNumber:int:readwrite;a:isTurn:Boolean:readonly",
});
