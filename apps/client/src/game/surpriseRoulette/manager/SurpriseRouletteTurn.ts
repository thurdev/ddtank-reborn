// Gerado de `surpriseRoulette/manager/SurpriseRouletteTurn.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Timer } from "@ddt/flash/utils/Timer";
import { TurnSoundControl } from "../../ddt/view/roulette/TurnSoundControl";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { Event } from "@ddt/flash/events/Event";
import type { SurpriseRouletteCell } from "../view/SurpriseRouletteCell";
import type { IEventDispatcher } from "@ddt/flash/events/IEventDispatcher";

export class SurpriseRouletteTurn extends EventDispatcher {
  declare _goodsList: SurpriseRouletteCell[];
  declare _turnType: number;
  declare _timer: Timer;
  declare _isStopTurn: boolean;
  declare _nowDelayTime: number;
  declare _sparkleNumber: number;
  declare _delay: any[];
  declare _turnTypeTimeSum: number;
  declare _stepTime: number;
  declare _startModerationNumber: number;
  declare _moderationNumber: number;
  declare _sound: TurnSoundControl;

  static readonly ZERO: number = 1;
  static readonly ONE: number = 1.1;
  static readonly TWO: number = 1.2;
  static readonly THREE: number = 1.3;
  static readonly COMPLETE: string = "surpriseRouletteTurnComplete";
  static readonly TYPE_SPEED_UP: number = 1;
  static readonly TYPE_SPEED_UNCHANGE: number = 2;
  static readonly TYPE_SPEED_DOWN: number = 3;
  static readonly MINTIME_PLAY_SOUNDONESTEP: number = 30;
  static readonly PLAY_SOUNDTHREESTEP_NUMBER: number = 14;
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
  }

  initEvent(): void {
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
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
      this._goodsList[this._sparkleNumber].setEffect(SurpriseRouletteTurn.THREE);
      this._clearPrevSelct(this._sparkleNumber);
      if (this._nowDelayTime > SurpriseRouletteTurn.MINTIME_PLAY_SOUNDONESTEP && this._turnType == SurpriseRouletteTurn.TYPE_SPEED_UP) {
        this._sound.stop();
        this._sound.playOneStep();
      }
      else if (this._turnType == SurpriseRouletteTurn.TYPE_SPEED_DOWN && this._moderationNumber <= SurpriseRouletteTurn.PLAY_SOUNDTHREESTEP_NUMBER) {
        this._sound.stop();
        this._sound.playThreeStep(this._moderationNumber);
      }
      else {
        this._sound.playSound();
      }
    }
  }

  _clearPrevSelct(param1: number): void {
    param1 |= 0;
    if (this._turnType == SurpriseRouletteTurn.TYPE_SPEED_UNCHANGE) {
      this._goodsList[this.getNum(param1 - 1)].setEffect(SurpriseRouletteTurn.TWO);
      this._goodsList[this.getNum(param1 - 2)].setEffect(SurpriseRouletteTurn.ONE);
      this._goodsList[this.getNum(param1 - 3)].setEffect(SurpriseRouletteTurn.ZERO);
    }
    else {
      this._goodsList[this.getNum(param1 - 1)].setEffect(SurpriseRouletteTurn.ZERO);
      this._goodsList[this.getNum(param1 - 2)].setEffect(SurpriseRouletteTurn.ZERO);
      this._goodsList[this.getNum(param1 - 3)].setEffect(SurpriseRouletteTurn.ZERO);
    }
  }

  getNum(param1: number): number {
    param1 |= 0;
    if (param1 < 0) {
      return param1 + this._goodsList.length;
    }
    return param1;
  }

  _timeComplete(param1: TimerEvent): void {
    this._updateTurnType(this._nowDelayTime);
    this.nowDelayTime += this._stepTime;
    this._nextNode();
    this._startTimer(this._nowDelayTime);
  }

  _updateTurnType(param1: number): void {
    param1 |= 0;
    switch (this._turnType) {
      case SurpriseRouletteTurn.TYPE_SPEED_UP:
        if (param1 <= this._delay[1]) {
          this.turnType = SurpriseRouletteTurn.TYPE_SPEED_UNCHANGE;
        }
        break;
      case SurpriseRouletteTurn.TYPE_SPEED_UNCHANGE:
        if (this._turnTypeTimeSum >= 3000 && this._sparkleNumber == this._startModerationNumber) {
          this.turnType = SurpriseRouletteTurn.TYPE_SPEED_DOWN;
        }
        break;
      case SurpriseRouletteTurn.TYPE_SPEED_DOWN:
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
    this.dispatchEvent(new Event(SurpriseRouletteTurn.COMPLETE));
  }

  turnPlate(param1: SurpriseRouletteCell[], param2: number): void {
    param2 |= 0;
    this.turnType = SurpriseRouletteTurn.TYPE_SPEED_UP;
    this._goodsList = param1;
    this.selectedGoodsNumber(param2);
    this.startTurn();
    this._startTimer(this._nowDelayTime);
  }

  get sparkleNumber(): number {
    return this._sparkleNumber;
  }

  set sparkleNumber(param1: number) {
    param1 |= 0;
    this._sparkleNumber = param1;
    if (this._sparkleNumber >= this._goodsList.length) {
      this._sparkleNumber = 0;
    }
  }

  get nowDelayTime(): number {
    return this._nowDelayTime;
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
      case SurpriseRouletteTurn.TYPE_SPEED_UP:
        this._nowDelayTime = int(this._delay[0]);
        this._stepTime = SurpriseRouletteTurn.SPEEDUP_RATE;
        break;
      case SurpriseRouletteTurn.TYPE_SPEED_UNCHANGE:
        this._nowDelayTime = int(this._delay[1]);
        this._stepTime = 0;
        break;
      case SurpriseRouletteTurn.TYPE_SPEED_DOWN:
        this._nowDelayTime = int(this._delay[1]);
        this._stepTime = SurpriseRouletteTurn.SPEEDDOWN_RATE;
    }
  }

  selectedGoodsNumber(param1: number): void {
    param1 |= 0;
    this._moderationNumber = int((this._delay[2] - this._delay[1]) / SurpriseRouletteTurn.SPEEDDOWN_RATE);
    var _loc2_: number = param1 - this._moderationNumber;
    while (_loc2_ < 0) {
      _loc2_ += this._goodsList.length;
    }
    this._startModerationNumber = _loc2_;
  }

  dispose(): void {
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
      this._timer = null;
    }
    if (this._sound) {
      this._sound.dispose();
      this._sound = null;
    }
  }

}
$class(SurpriseRouletteTurn, "surpriseRoulette.manager.SurpriseRouletteTurn", {
  fields(this: SurpriseRouletteTurn) {
    this._goodsList ??= null;
    this._turnType = 1;
    this._timer ??= null;
    this._isStopTurn = false;
    this._nowDelayTime ??= 0;
    this._sparkleNumber = 0;
    this._delay ??= null;
    this._turnTypeTimeSum = 0;
    this._stepTime = 0;
    this._startModerationNumber = 0;
    this._moderationNumber = 0;
    this._sound ??= null;
    this._delay = [500, 30, 500];
  },
  describe: "a:sparkleNumber:int:readwrite;a:nowDelayTime:int:readwrite;a:turnType:int:writeonly",
});
