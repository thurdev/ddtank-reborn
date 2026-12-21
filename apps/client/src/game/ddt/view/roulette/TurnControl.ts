// Gerado de `ddt/view/roulette/TurnControl.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Timer } from "@ddt/flash/utils/Timer";
import { TurnSoundControl } from "./TurnSoundControl";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import type { RouletteGoodsCell } from "./RouletteGoodsCell";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class TurnControl extends EventDispatcher {
  declare _goodsList: RouletteGoodsCell[];
  declare _turnType: number;
  declare _timer: Timer;
  declare _timerII: Timer;
  declare _isStopTurn: boolean;
  declare _nowDelayTime: number;
  declare _sparkleNumber: number;
  declare _delay: any[];
  declare _moveTime: any[];
  declare _selectedGoodsNumber: number;
  declare _turnTypeTimeSum: number;
  declare _stepTime: number;
  declare _startModerationNumber: number;
  declare _moderationNumber: number;
  declare _sound: TurnSoundControl;

  static readonly TURNCOMPLETE: string = "turn_complete";
  static readonly TYPE_SPEED_UP: number = 1;
  static readonly TYPE_SPEED_UNCHANGE: number = 2;
  static readonly TYPE_SPEED_DOWN: number = 3;
  static readonly MINTIME_PLAY_SOUNDONESTEP: number = 30;
  static readonly PLAY_SOUNDTHREESTEP_NUMBER: number = 14;
  static readonly SHADOW_NUMBER: number = 3;
  static readonly DOWN_SUB_SHADOW_BOL: number = 9;
  static readonly SPEEDUP_RATE: number = -60;
  static readonly SPEEDDOWN_RATE: number = 30;

  constructor(param1: IEventDispatcher = null) {
    super(param1);
    $init(this);
    this.init();
    this.initEvent();
  }

  init(): void {
    this._timer = new Timer(100, 1);
    this._timer.stop();
    this._sound = new TurnSoundControl();
    this._timerII = new Timer(600);
    this._timerII.stop();
  }

  set autoMove(param1: boolean) {
    if (param1) {
      this._timerII.start();
    }
    else {
      this._timerII.stop();
    }
  }

  initEvent(): void {
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
    this._timerII.addEventListener(TimerEvent.TIMER, $m(this, "_timerIITimer"));
  }

  _startTimer(param1: number): void {
    param1 |= 0;
    if (!this._isStopTurn) {
      this._timer.delay = param1;
      this._timer.reset();
      this._timer.start();
    }
  }

  _nextNode(): void {
    if (!this._isStopTurn) {
      this.sparkleNumber += 1;
      this._goodsList[this.sparkleNumber].setSparkle();
      this._clearPrevSelct(this.sparkleNumber, this.prevSelected);
      if (this.nowDelayTime > TurnControl.MINTIME_PLAY_SOUNDONESTEP && this.turnType == TurnControl.TYPE_SPEED_UP) {
        this._sound.stop();
        this._sound.playOneStep();
      }
      else if (this.turnType == TurnControl.TYPE_SPEED_DOWN && this._moderationNumber <= TurnControl.PLAY_SOUNDTHREESTEP_NUMBER) {
        this._sound.stop();
        this._sound.playThreeStep(this._moderationNumber);
      }
      else {
        this._sound.playSound();
      }
    }
  }

  _clearPrevSelct(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: number = 0;
    var _loc3_: number = param1 - param2 < 0 ? int(int(param1 - param2 + this._goodsList.length)) : int(int(param1 - param2));
    if (_loc3_ == 1) {
      this._goodsList[param2].selected = false;
    }
    else {
      _loc4_ = param1 - 1 < 0 ? int(int(param1 - 1 + this._goodsList.length)) : int(int(param1 - 1));
      this._goodsList[_loc4_].setGreep();
      this._goodsList[param2].selected = false;
    }
  }

  _timeComplete(param1: TimerEvent): void {
    this._updateTurnType(this.nowDelayTime);
    this.nowDelayTime += this._stepTime;
    this._nextNode();
    this._startTimer(this.nowDelayTime);
  }

  _timerIITimer(param1: TimerEvent): void {
    this._goodsList[this.sparkleNumber].setGreep();
    this._goodsList[this.sparkleNumber].selected = false;
    this.sparkleNumber += 1;
    if (this.sparkleNumber == this._goodsList.length) {
      this.sparkleNumber = 0;
    }
    this._goodsList[this.sparkleNumber].setSparkle();
  }

  _updateTurnType(param1: number): void {
    param1 |= 0;
    switch (this.turnType) {
      case TurnControl.TYPE_SPEED_UP:
        if (param1 <= this._delay[1]) {
          this.turnType = TurnControl.TYPE_SPEED_UNCHANGE;
        }
        break;
      case TurnControl.TYPE_SPEED_UNCHANGE:
        if (this._turnTypeTimeSum >= this._moveTime[1] && this._sparkleNumber == this._startModerationNumber) {
          this.turnType = TurnControl.TYPE_SPEED_DOWN;
        }
        break;
      case TurnControl.TYPE_SPEED_DOWN:
        --this._moderationNumber;
        if (this._moderationNumber <= 0) {
          this.stopTurn();
        }
    }
  }

  startTurn(): void {
    this._isStopTurn = false;
    --this.sparkleNumber;
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
  }

  stopTurn(): void {
    this._isStopTurn = true;
    this._timer.stop();
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
    this._turnComplete();
  }

  _turnComplete(): void {
    this.dispatchEvent(new Event(TurnControl.TURNCOMPLETE));
  }

  turnPlate(param1: RouletteGoodsCell[], param2: number): void {
    param2 |= 0;
    this.turnType = TurnControl.TYPE_SPEED_UP;
    this._goodsList = param1;
    this.selectedGoodsNumber = param2;
    this.startTurn();
    this._startTimer(this.nowDelayTime);
  }

  turnPlateII(param1: RouletteGoodsCell[]): void {
    this._goodsList = param1;
    this.autoMove = true;
  }

  set sparkleNumber(param1: number) {
    param1 |= 0;
    this._sparkleNumber = param1;
    if (this._sparkleNumber >= this._goodsList.length) {
      this._sparkleNumber = 0;
    }
  }

  get sparkleNumber(): number {
    return this._sparkleNumber;
  }

  get prevSelected(): number {
    var _loc2_: number = 0;
    var _loc1_: number = 0;
    switch (this._turnType) {
      case TurnControl.TYPE_SPEED_UP:
        _loc1_ = this.sparkleNumber == 0 ? int(int(this._goodsList.length - 1)) : int(int(this._sparkleNumber - 1));
        break;
      case TurnControl.TYPE_SPEED_UNCHANGE:
        _loc1_ = this.sparkleNumber - TurnControl.SHADOW_NUMBER < 0 ? int(int(this.sparkleNumber - TurnControl.SHADOW_NUMBER + this._goodsList.length)) : int(int(this.sparkleNumber - TurnControl.SHADOW_NUMBER));
        break;
      case TurnControl.TYPE_SPEED_DOWN:
        if (this._moderationNumber > TurnControl.DOWN_SUB_SHADOW_BOL) {
          _loc1_ = this.sparkleNumber - TurnControl.SHADOW_NUMBER < 0 ? int(int(this.sparkleNumber - TurnControl.SHADOW_NUMBER + this._goodsList.length)) : int(int(this.sparkleNumber - TurnControl.SHADOW_NUMBER));
        }
        else {
          _loc2_ = this._moderationNumber >= 7 ? int(int(this._moderationNumber - 6)) : int(int(1));
          _loc1_ = this.sparkleNumber - _loc2_ < 0 ? int(int(this.sparkleNumber - _loc2_ + this._goodsList.length)) : int(int(this._sparkleNumber - _loc2_));
          if (this._moderationNumber >= 8) {
            this._goodsList[_loc1_ + 1 >= this._goodsList.length ? 0 : _loc1_ + 1].selected = false;
          }
        }
    }
    return _loc1_;
  }

  set nowDelayTime(param1: number) {
    param1 |= 0;
    this._turnTypeTimeSum += this._nowDelayTime;
    this._nowDelayTime = param1;
  }

  get nowDelayTime(): number {
    return this._nowDelayTime;
  }

  set turnType(param1: number) {
    param1 |= 0;
    this._turnType = param1;
    this._turnTypeTimeSum = 0;
    switch (this._turnType) {
      case TurnControl.TYPE_SPEED_UP:
        this._nowDelayTime = int(this._delay[0]);
        this._stepTime = TurnControl.SPEEDUP_RATE;
        break;
      case TurnControl.TYPE_SPEED_UNCHANGE:
        this._nowDelayTime = int(this._delay[1]);
        this._stepTime = 0;
        break;
      case TurnControl.TYPE_SPEED_DOWN:
        this._nowDelayTime = int(this._delay[1]);
        this._stepTime = TurnControl.SPEEDDOWN_RATE;
    }
  }

  get turnType(): number {
    return this._turnType;
  }

  set goodsList(param1: RouletteGoodsCell[]) {
    this._goodsList = param1;
  }

  set selectedGoodsNumber(param1: number) {
    param1 |= 0;
    this._selectedGoodsNumber = param1;
    this._moderationNumber = int((this._delay[2] - this._delay[1]) / TurnControl.SPEEDDOWN_RATE);
    var _loc2_: number = this._selectedGoodsNumber - this._moderationNumber;
    while (_loc2_ < 0) {
      _loc2_ += this._goodsList.length;
    }
    this._startModerationNumber = _loc2_;
  }

  dispose(): void {
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
      this._timerII.removeEventListener(TimerEvent.TIMER, $m(this, "_timerIITimer"));
      this._timer = null;
    }
    if (this._sound) {
      this._sound.stop();
      this._sound.dispose();
      this._sound = null;
    }
  }

}
$class(TurnControl, "ddt.view.roulette.TurnControl", {
  fields(this: TurnControl) {
    this._goodsList ??= null;
    this._turnType = 1;
    this._timer ??= null;
    this._timerII ??= null;
    this._isStopTurn = false;
    this._nowDelayTime = 1000;
    this._sparkleNumber = 0;
    this._delay ??= null;
    this._moveTime ??= null;
    this._selectedGoodsNumber = 0;
    this._turnTypeTimeSum = 0;
    this._stepTime = 0;
    this._startModerationNumber = 0;
    this._moderationNumber = 0;
    this._sound ??= null;
    this._delay = [500, 30, 500];
    this._moveTime = [2000, 3000, 2000];
  },
  describe: "a:autoMove:Boolean:writeonly;a:sparkleNumber:int:readwrite;a:nowDelayTime:int:readwrite;a:turnType:int:readwrite;a:goodsList:__AS3__.vec::Vector.<ddt.view.roulette::RouletteGoodsCell>:writeonly;a:selectedGoodsNumber:int:writeonly",
});
