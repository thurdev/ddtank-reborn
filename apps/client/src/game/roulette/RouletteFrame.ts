// Gerado de `roulette/RouletteFrame.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { RouletteCell } from "./RouletteCell";
import { LeftRouletteGlintView } from "./LeftRouletteGlintView";
import { Timer } from "@ddt/flash/utils/Timer";
import { TurnSoundControl } from "../ddt/view/roulette/TurnSoundControl";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LeftGunRouletteManager } from "./LeftGunRouletteManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { CrazyTankSocketEvent } from "../ddt/events/CrazyTankSocketEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { SoundManager } from "../ddt/manager/SoundManager";
import { RouletteFrameEvent } from "./RouletteFrameEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { SelectedButton } from "../com/pickgliss/ui/controls/SelectedButton";
import type { Point } from "@ddt/flash/geom/Point";
import type { PackageIn } from "../road7th/comm/PackageIn";

export class RouletteFrame extends Sprite {
  declare _rouletteBG: Bitmap;
  declare _rechargeableBG: Bitmap;
  declare _recurBG: Bitmap;
  declare _goodsList: RouletteCell[];
  declare _glintView: LeftRouletteGlintView;
  declare _pointArray: any[];
  declare _pointNumArr: any[];
  declare _isStopTurn: boolean;
  declare _turnSlectedNumber: number;
  declare _timer: Timer;
  declare _moderationNumber: number;
  declare _nowDelayTime: number;
  declare _turnType: number;
  declare _delay: any[];
  declare _moveTime: any[];
  declare _selectedGoodsNumber: number;
  declare _turnTypeTimeSum: number;
  declare _stepTime: number;
  declare _startModerationNumber: number;
  declare _arrNum: any[];
  declare _close: SelectedButton;
  declare _help: SelectedButton;
  declare _start: SelectedButton;
  declare _exchange: SelectedButton;
  declare _numbmpVec: Bitmap[];
  declare _pointLength: any[];
  declare _sound: TurnSoundControl;
  declare _isSend: boolean;
  declare _sparkleNumber: number;

  static readonly TYPE_SPEED_UP: number = 1;
  static readonly TYPE_SPEED_UNCHANGE: number = 2;
  static readonly TYPE_SPEED_DOWN: number = 3;
  static readonly SHADOW_NUMBER: number = 1;
  static readonly DOWN_SUB_SHADOW_BOL: number = 3;
  static readonly GLINT_ONE_TIME: number = 3000;
  static readonly SPEEDUP_RATE: number = -70;
  static readonly SPEEDDOWN_RATE: number = 40;
  static readonly MINTIME_PLAY_SOUNDONESTEP: number = 30;
  static readonly PLAY_SOUNDTHREESTEP_NUMBER: number = 14;
  static readonly ESCkeyCode: number = 27;

  constructor() {
    super();
    $init(this);
    this.initView();
    this.initEvent();
  }

  initView(): void {
    var _loc1_: any[] = null;
    var _loc2_: any[] = null;
    var _loc3_: number = 0;
    var _loc5_: Bitmap = null;
    var _loc4_: number = 0;
    _loc1_ = null;
    _loc2_ = null;
    _loc3_ = 0;
    _loc5_ = null;
    var _loc6_: Bitmap = null;
    var _loc7_: RouletteCell = null;
    this.getAllNumPoint();
    this.getAllGoodsPoint();
    _loc1_ = new Array();
    _loc1_.push(0, 0, 0, 0, 60, 60, 60, 80, -60, -60, -70, -60, 0, 0, 0, 0, 60, 60, 50, 60);
    _loc2_ = new Array();
    _loc2_.push(0, 60, 120, 180, 240, 300);
    this._goodsList = [];
    this._sound = new TurnSoundControl();
    this._timer = new Timer(100, 1);
    this._timer.stop();
    this._rouletteBG = ComponentFactory.Instance.creatBitmap("asset.roulette.TurnplateMainView");
    this.addChild(this._rouletteBG);
    this._rechargeableBG = ComponentFactory.Instance.creatBitmap("asset.roulette.rechargeable");
    this.addChild(this._rechargeableBG);
    this._recurBG = ComponentFactory.Instance.creatBitmap("asset.roulette.recur");
    this._recurBG.smoothing = true;
    this._recurBG.rotation = -60;
    this.addChild(this._recurBG);
    this._arrNum = new Array();
    this._arrNum = LeftGunRouletteManager.instance.ArrNum;
    this._numbmpVec = [];
    _loc3_ = 0;
    while (_loc3_ < this._arrNum.length) {
      _loc5_ = ComponentFactory.Instance.creatBitmap("asset.roulette.number.bg" + this._arrNum[_loc3_]);
      _loc5_.x = Number(this._pointNumArr[_loc3_].x);
      _loc5_.y = Number(this._pointNumArr[_loc3_].y);
      _loc5_.rotation = Number(_loc1_[_loc3_]);
      _loc5_.smoothing = true;
      this.addChild(_loc5_);
      this._numbmpVec.push(_loc5_);
      _loc3_++;
    }
    this._start = ComponentFactory.Instance.creatComponentByStylename("roulette.startBtn");
    this._exchange = ComponentFactory.Instance.creatComponentByStylename("roulette.exchangeBtn");
    this._close = ComponentFactory.Instance.creatComponentByStylename("roulette.closeBtn");
    this._help = ComponentFactory.Instance.creatComponentByStylename("roulette.helpBtn");
    this.addChild(this._start);
    this._start.transparentEnable = true;
    this.addChild(this._exchange);
    this._exchange.transparentEnable = true;
    this.addChild(this._close);
    this.addChild(this._help);
    this._exchange.visible = false;
    this._exchange.mouseEnabled = false;
    _loc4_ = 0;
    while (_loc4_ <= 5) {
      _loc6_ = ComponentFactory.Instance.creatBitmap("asset.awardSystem.roulette.CellBGAsset");
      _loc7_ = new RouletteCell(_loc6_);
      _loc7_.x = Number(this._pointArray[_loc4_].x);
      _loc7_.y = Number(this._pointArray[_loc4_].y);
      _loc7_.rotation = Number(_loc2_[_loc4_]);
      _loc7_.selected = false;
      _loc7_.cellBG = false;
      this.addChild(_loc7_);
      this._goodsList.push(_loc7_);
      _loc4_++;
    }
    this._glintView = new LeftRouletteGlintView(this._pointArray);
    this.addChild(this._glintView);
  }

  initEvent(): void {
    SocketManager.Instance.addEventListener(CrazyTankSocketEvent.LEFT_GUN_ROULETTE_START, $m(this, "_getItem"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
    this._start.addEventListener(MouseEvent.CLICK, $m(this, "__startHandler"));
    this._exchange.addEventListener(MouseEvent.CLICK, $m(this, "__exchangeHandler"));
    this._close.addEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    this._help.addEventListener(MouseEvent.CLICK, $m(this, "__helpHandler"));
    this.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  __keyDownHandler(param1: KeyboardEvent): void {
    SoundManager.instance.play("008");
    if (param1.keyCode == RouletteFrame.ESCkeyCode && this._close.mouseEnabled) {
      this.dispose();
    }
  }

  getAllGoodsPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = new Array();
    var _loc1_: number = 0;
    while (_loc1_ < this._pointLength[0]) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("roulette.aperture.point" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
  }

  getAllNumPoint(): void {
    var _loc2_: Point = null;
    this._pointNumArr = new Array();
    var _loc1_: number = 0;
    while (_loc1_ < this._pointLength[1]) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("roulette.number.point" + _loc1_);
      this._pointNumArr.push(_loc2_);
      _loc1_++;
    }
  }

  test(): void {
    this._isSend = this.isSendNotice("1.5");
    var _loc3_: any[] = new Array();
    var _loc4_: string = this._arrNum[0] + "." + this._arrNum[2];
    var _loc5_: string = this._arrNum[4] + "." + this._arrNum[6];
    var _loc6_: string = this._arrNum[8] + "." + this._arrNum[10];
    var _loc7_: string = this._arrNum[12] + "." + this._arrNum[14];
    var _loc8_: string = this._arrNum[16] + "." + this._arrNum[18];
    _loc3_.push(_loc4_, _loc5_, _loc6_, _loc7_, _loc8_, "0");
    this.turnSlectedNumber = _loc3_.indexOf("1.5");
    if (this.turnSlectedNumber == -1) {
      return;
    }
    this.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
    this.turnPlate(this.turnSlectedNumber);
  }

  _getItem(param1: CrazyTankSocketEvent): void {
    var _loc2_: PackageIn = param1.pkg;
    var _loc3_: number = _loc2_.readInt();
    var _loc4_: string = _loc2_.readUTF();
    this._isSend = this.isSendNotice(_loc4_);
    if (_loc3_ <= 0) {
      this._start.visible = this._start.mouseEnabled = false;
      this._exchange.visible = this._exchange.mouseEnabled = true;
      this.dispatchEvent(new RouletteFrameEvent(RouletteFrameEvent.ROULETTE_VISIBLE, _loc4_, null));
    }
    var _loc5_: any[] = new Array();
    var _loc6_: string = this._arrNum[0] + "." + this._arrNum[2];
    var _loc7_: string = this._arrNum[4] + "." + this._arrNum[6];
    var _loc8_: string = this._arrNum[8] + "." + this._arrNum[10];
    var _loc9_: string = this._arrNum[12] + "." + this._arrNum[14];
    var _loc10_: string = this._arrNum[16] + "." + this._arrNum[18];
    _loc5_.push(_loc6_, _loc7_, _loc8_, _loc9_, _loc10_, "0");
    this.turnSlectedNumber = _loc5_.indexOf(_loc4_);
    if (this.turnSlectedNumber == -1) {
      return;
    }
    this.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
    this.turnPlate(this.turnSlectedNumber);
  }

  isSendNotice(param1: string): boolean {
    var _loc2_: any[] = param1.split(".");
    var _loc3_: number = int(_loc2_[0]);
    if (_loc3_ >= 2) {
      return true;
    }
    return false;
  }

  _timeComplete(param1: TimerEvent): void {
    this.updateTurnType(this.nowDelayTime);
    this.nowDelayTime += this._stepTime;
    this.nextNode();
    this.startTimer(this.nowDelayTime);
  }

  __startHandler(param1: MouseEvent): void {
    SoundManager.instance.stopMusic();
    SoundManager.instance.play("008");
    this._glintView.stopGlint();
    this._exchange.mouseEnabled = false;
    this._exchange.visible = false;
    SocketManager.Instance.out.sendStartTurn_LeftGun();
  }

  __exchangeHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this._start.mouseEnabled = false;
    this._start.visible = false;
    this.dispatchEvent(new RouletteFrameEvent(RouletteFrameEvent.BUTTON_CLICK));
  }

  __closeHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    this.dispose();
  }

  __helpHandler(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    LeftGunRouletteManager.instance.showhelpFrame();
  }

  updateTurnType(param1: number): void {
    param1 |= 0;
    var _loc2_: number = this.turnSlectedNumber;
    switch (this.turnType) {
      case RouletteFrame.TYPE_SPEED_UP:
        if (param1 <= this._delay[1]) {
          this.turnType = RouletteFrame.TYPE_SPEED_UNCHANGE;
        }
        break;
      case RouletteFrame.TYPE_SPEED_UNCHANGE:
        if (this._turnTypeTimeSum >= this._moveTime[1] && this._sparkleNumber == this._startModerationNumber) {
          this.turnType = RouletteFrame.TYPE_SPEED_DOWN;
        }
        break;
      case RouletteFrame.TYPE_SPEED_DOWN:
        --this._moderationNumber;
        if (this._moderationNumber <= 0) {
          this.stopTurn();
        }
    }
  }

  startTimer(param1: number): void {
    param1 |= 0;
    if (!this._isStopTurn) {
      this._timer.delay = param1;
      this._timer.reset();
      this._timer.start();
    }
  }

  nextNode(): void {
    if (!this._isStopTurn) {
      this.sparkleNumber += 1;
      if (this.sparkleNumber == -1) {
        return;
      }
      this._goodsList[this.sparkleNumber].setSparkle();
      this.clearPrevSelct(this.sparkleNumber, this.prevSelected);
      if (this.nowDelayTime > RouletteFrame.MINTIME_PLAY_SOUNDONESTEP && this.turnType == RouletteFrame.TYPE_SPEED_UP) {
        this._sound.stop();
        this._sound.playOneStep();
      }
      else if (this.turnType == RouletteFrame.TYPE_SPEED_DOWN && this._moderationNumber <= RouletteFrame.PLAY_SOUNDTHREESTEP_NUMBER) {
        this._sound.stop();
        this._sound.playThreeStep(this._moderationNumber);
      }
      else {
        this._sound.playSound();
      }
    }
  }

  turnPlate(param1: number): void {
    param1 |= 0;
    this.turnType = RouletteFrame.TYPE_SPEED_UP;
    this.selectedGoodsNumber = param1;
    this.startTurn();
    this.startTimer(this.nowDelayTime);
  }

  startTurn(): void {
    this._isStopTurn = false;
    --this.sparkleNumber;
    this._start.mouseEnabled = this._exchange.mouseEnabled = this._help.mouseEnabled = this._close.mouseEnabled = false;
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
  }

  stopTurn(): void {
    this._isStopTurn = true;
    this._timer.stop();
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
    this._turnComplete();
  }

  _turnComplete(): void {
    SoundManager.instance.playMusic("140");
    SoundManager.instance.play("126");
    this._start.mouseEnabled = this._exchange.mouseEnabled = this._close.mouseEnabled = this._help.mouseEnabled = true;
    this._goodsList[this.turnSlectedNumber].selected = false;
    this._glintView.showThreeCell(this.turnSlectedNumber);
    SocketManager.Instance.out.sendEndTurn_LeftGun();
    this._start.visible = this._start.mouseEnabled = this.turnSlectedNumber == 5 ? Boolean(Boolean(true)) : Boolean(Boolean(false));
    this._exchange.visible = this._exchange.mouseEnabled = this.turnSlectedNumber == 5 ? Boolean(Boolean(false)) : Boolean(Boolean(true));
    this.addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  clearPrevSelct(param1: number, param2: number): void {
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

  removeEvent(): void {
    SocketManager.Instance.removeEventListener(CrazyTankSocketEvent.LEFT_GUN_ROULETTE_START, $m(this, "_getItem"));
    this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timeComplete"));
    this._start.removeEventListener(MouseEvent.CLICK, $m(this, "__startHandler"));
    this._exchange.removeEventListener(MouseEvent.CLICK, $m(this, "__exchangeHandler"));
    this._close.removeEventListener(MouseEvent.CLICK, $m(this, "__closeHandler"));
    this._help.removeEventListener(MouseEvent.CLICK, $m(this, "__helpHandler"));
    this.removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDownHandler"));
  }

  dispose(): void {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    this.removeEvent();
    if (this._rouletteBG) {
      ObjectUtils.disposeObject(this._rouletteBG);
    }
    this._rouletteBG = null;
    if (this._rechargeableBG) {
      ObjectUtils.disposeObject(this._rechargeableBG);
    }
    this._rechargeableBG = null;
    if (this._recurBG) {
      ObjectUtils.disposeObject(this._recurBG);
    }
    this._recurBG = null;
    if (this._goodsList && this._goodsList.length > 0) {
      _loc1_ = 0;
      while (_loc1_ < this._goodsList.length) {
        if (this._goodsList[_loc1_]) {
          ObjectUtils.disposeObject(this._goodsList[_loc1_]);
        }
        this._goodsList[_loc1_] = null;
        _loc1_++;
      }
    }
    this._goodsList = null;
    if (this._glintView) {
      ObjectUtils.disposeObject(this._glintView);
    }
    this._glintView = null;
    if (this._close) {
      ObjectUtils.disposeObject(this._close);
    }
    this._close = null;
    if (this._help) {
      ObjectUtils.disposeObject(this._help);
    }
    this._help = null;
    if (this._start) {
      ObjectUtils.disposeObject(this._start);
    }
    this._start = null;
    if (this._exchange) {
      ObjectUtils.disposeObject(this._exchange);
    }
    this._exchange = null;
    if (this._numbmpVec && this._numbmpVec.length > 0) {
      _loc2_ = 0;
      while (_loc2_ < this._numbmpVec.length) {
        if (this._numbmpVec[_loc2_]) {
          ObjectUtils.disposeObject(this._numbmpVec[_loc2_]);
        }
        this._numbmpVec[_loc2_] = null;
        _loc2_++;
      }
    }
    this._numbmpVec = null;
    if (this._timer) {
      this._timer = null;
    }
    if (this._sound) {
      this._sound.stop();
      this._sound.dispose();
      this._sound = null;
    }
    SoundManager.instance.playMusic("062");
    LeftGunRouletteManager.instance.setRouletteFramenull();
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  get turnSlectedNumber(): number {
    return this._turnSlectedNumber;
  }

  set turnSlectedNumber(param1: number) {
    param1 |= 0;
    this._turnSlectedNumber = param1;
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
      case RouletteFrame.TYPE_SPEED_UP:
        this._nowDelayTime = int(this._delay[0]);
        this._stepTime = RouletteFrame.SPEEDUP_RATE;
        break;
      case RouletteFrame.TYPE_SPEED_UNCHANGE:
        this._nowDelayTime = int(this._delay[1]);
        this._stepTime = 0;
        break;
      case RouletteFrame.TYPE_SPEED_DOWN:
        this._nowDelayTime = int(this._delay[1]);
        this._stepTime = RouletteFrame.SPEEDDOWN_RATE;
    }
  }

  get turnType(): number {
    return this._turnType;
  }

  set selectedGoodsNumber(param1: number) {
    param1 |= 0;
    this._selectedGoodsNumber = param1;
    this._moderationNumber = int((this._delay[2] - this._delay[1]) / RouletteFrame.SPEEDDOWN_RATE);
    var _loc2_: number = this._selectedGoodsNumber - this._moderationNumber;
    while (_loc2_ < 0) {
      _loc2_ += this._goodsList.length;
    }
    this._startModerationNumber = _loc2_;
  }

  get prevSelected(): number {
    var _loc2_: number = 0;
    var _loc1_: number = 0;
    switch (this._turnType) {
      case RouletteFrame.TYPE_SPEED_UP:
        _loc1_ = this.sparkleNumber == 0 ? int(int(this._goodsList.length - 1)) : int(int(this._sparkleNumber - 1));
        break;
      case RouletteFrame.TYPE_SPEED_UNCHANGE:
        _loc1_ = this.sparkleNumber - RouletteFrame.SHADOW_NUMBER < 0 ? int(int(this.sparkleNumber - RouletteFrame.SHADOW_NUMBER + this._goodsList.length)) : int(int(this.sparkleNumber - RouletteFrame.SHADOW_NUMBER));
        break;
      case RouletteFrame.TYPE_SPEED_DOWN:
        if (this._moderationNumber > RouletteFrame.DOWN_SUB_SHADOW_BOL) {
          _loc1_ = this.sparkleNumber - RouletteFrame.SHADOW_NUMBER < 0 ? int(int(this.sparkleNumber - RouletteFrame.SHADOW_NUMBER + this._goodsList.length)) : int(int(this.sparkleNumber - RouletteFrame.SHADOW_NUMBER));
        }
        else {
          _loc2_ = this._moderationNumber >= 3 ? int(int(this._moderationNumber - 2)) : int(int(1));
          _loc1_ = this.sparkleNumber - _loc2_ < 0 ? int(int(this.sparkleNumber - _loc2_ + this._goodsList.length)) : int(int(this._sparkleNumber - _loc2_));
          if (this._moderationNumber >= 6) {
            this._goodsList[_loc1_ + 1 >= this._goodsList.length ? 0 : _loc1_ + 1].selected = false;
          }
        }
    }
    return _loc1_;
  }

}
$class(RouletteFrame, "roulette.RouletteFrame", {
  implements: [Disposeable],
  fields(this: RouletteFrame) {
    this._rouletteBG ??= null;
    this._rechargeableBG ??= null;
    this._recurBG ??= null;
    this._goodsList ??= null;
    this._glintView ??= null;
    this._pointArray ??= null;
    this._pointNumArr ??= null;
    this._isStopTurn = false;
    this._turnSlectedNumber ??= 0;
    this._timer ??= null;
    this._moderationNumber = 0;
    this._nowDelayTime = 1000;
    this._turnType = 1;
    this._delay ??= null;
    this._moveTime ??= null;
    this._selectedGoodsNumber = 0;
    this._turnTypeTimeSum = 0;
    this._stepTime = 0;
    this._startModerationNumber = 0;
    this._arrNum ??= null;
    this._close ??= null;
    this._help ??= null;
    this._start ??= null;
    this._exchange ??= null;
    this._numbmpVec ??= null;
    this._pointLength ??= null;
    this._sound ??= null;
    this._isSend ??= false;
    this._sparkleNumber = 0;
    this._delay = [600, 50, 600];
    this._moveTime = [2000, 3000, 2000];
    this._pointLength = [6, 20];
  },
  describe: "a:turnSlectedNumber:int:readwrite;a:sparkleNumber:int:readwrite;a:nowDelayTime:int:readwrite;a:turnType:int:readwrite;a:selectedGoodsNumber:int:writeonly",
});
