// Gerado de `LimitAward/LimitAwardButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m, int, uint } from "@ddt/flash/as3";
import { Component } from "../com/pickgliss/ui/core/Component";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Timer } from "@ddt/flash/utils/Timer";
import { CalendarManager } from "../calendar/CalendarManager";
import { TimeManager } from "../ddt/manager/TimeManager";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { SoundManager } from "../ddt/manager/SoundManager";
import type { MovieImage } from "../com/pickgliss/ui/image/MovieImage";
import type { FilterFrameText } from "../com/pickgliss/ui/text/FilterFrameText";
import type { Point } from "@ddt/flash/geom/Point";
import type { TimeTip } from "../ddt/view/bossbox/TimeTip";
import type { IEffect } from "../com/pickgliss/effect/IEffect";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class LimitAwardButton extends Component {
  declare _openLimitAward: Sprite;
  declare _LimitAwardButton: MovieImage;
  declare _delayText: Sprite;
  declare timeText: FilterFrameText;
  declare _eventActives: any[];
  declare timeDiff: number;
  declare beginTime: Date;
  declare endTime: Date;
  declare _pointArray: Point[];
  declare _timeSprite: TimeTip;
  declare _timer: Timer;
  declare _taskShineEffect: IEffect;

  static readonly HALL_POINT: number = 0;
  static readonly PVR_ROOMLIST_POINT: number = 1;
  static readonly PVP_ROOM_POINT: number = 2;
  static readonly PVE_ROOMLIST_POINT: number = 3;
  static readonly PVE_ROOM_POINT: number = 4;

  constructor(param1: number) {
    param1 |= 0;
    super();
    this.initView(param1);
    this.initEvent();
  }

  initView(param1: number): void {
    param1 |= 0;
    this._getPoint();
    this._eventActives = CalendarManager.getInstance().eventActives;
    this.timeDiff = int((CalendarManager.getInstance().getShowActiveInfo().end.getTime() - TimeManager.Instance.Now().getTime()) / 1000);
    this._delayText = new Sprite();
    this._openLimitAward = new Sprite();
    this._openLimitAward.graphics.beginFill(0, 0);
    this._openLimitAward.graphics.drawRect(950, 240, 115, 70);
    this._openLimitAward.graphics.endFill();
    this._LimitAwardButton = ComponentFactory.Instance.creat("LimitAward.Button");
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.timeBox.timeBGAsset");
    this.timeText = ComponentFactory.Instance.creat("LimitAward.TimeBoxStyle");
    this.addChild(this._openLimitAward);
    this._openLimitAward.addChild(this._LimitAwardButton);
    this._delayText.addChild(_loc2_);
    this._delayText.addChild(this.timeText);
    this.addChild(this._delayText);
    this._timeSprite = ComponentFactory.Instance.creat("LimitAwardBox.TimeTipTwo");
    this._timeSprite.tipData = LanguageMgr.GetTranslation("tanl.timebox.LimitAwardTip");
    this._timeSprite.setView(this._openLimitAward, this._delayText);
    this._timeSprite.buttonMode = true;
    this.addChild(this._timeSprite);
    this._timer = new Timer(1000, int(this.timeDiff));
    this._timer.start();
    if ((param1 == LimitAwardButton.PVE_ROOMLIST_POINT || param1 == LimitAwardButton.PVR_ROOMLIST_POINT) && this.timeDiff > -1) {
      this._delayText.x = 79;
      this._delayText.y = -29;
      this._delayText.width = 130;
      this._LimitAwardButton.setFrame(1);
    }
    else if ((param1 == LimitAwardButton.PVP_ROOM_POINT || param1 == LimitAwardButton.PVE_ROOM_POINT) && this.timeDiff > -1) {
      this._openLimitAward.x = 3;
      this._openLimitAward.y = -3;
      this._delayText.x = -30;
      this._delayText.y = 20;
      this._delayText.width = 115;
      this._LimitAwardButton.setFrame(1);
    }
    else if (param1 == LimitAwardButton.HALL_POINT && this.timeDiff > -1) {
      this._openLimitAward.x = 3;
      this._openLimitAward.y = -3;
      this._delayText.x = -30;
      this._delayText.y = 20;
      this._delayText.width = 115;
    }
    this.x = this._pointArray[param1].x;
    this.y = this._pointArray[param1].y;
  }

  initEvent(): void {
    if (this._openLimitAward) {
      this._openLimitAward.addEventListener(MouseEvent.CLICK, $m(this, "onClick"));
    }
    if (this._timeSprite) {
      this._timeSprite.addEventListener(MouseEvent.CLICK, $m(this, "onClick"));
    }
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "timerHandler"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__complete"));
  }

  timerHandler(param1: TimerEvent): void {
    this.timeText.text = this.getTimeDiff(this.timeDiff);
    --this.timeDiff;
  }

  __complete(param1: TimerEvent): void {
    ObjectUtils.disposeObject(this);
  }

  getTimeDiff(param1: number): string {
    param1 |= 0;
    var _loc2_: number = 0;
    var _loc3_: number = 0;
    var _loc4_: number = 0;
    if (param1 >= 0) {
      _loc2_ = uint(Math.floor(param1 / 60 / 60 / 24));
      param1 %= 60 * 60 * 24;
      _loc3_ = uint(Math.floor(param1 / 60 / 60));
      param1 %= 60 * 60;
      _loc4_ = uint(Math.floor(param1 / 60));
    }
    return _loc2_ + LanguageMgr.GetTranslation("day") + this.fixZero(_loc3_) + LanguageMgr.GetTranslation("church.weddingRoom.frame.AddWeddingRoomFrame.hour") + this.fixZero(_loc4_) + LanguageMgr.GetTranslation("church.weddingRoom.frame.AddWeddingRoomFrame.minute");
  }

  fixZero(param1: number): string {
    param1 >>>= 0;
    return param1 < 10 ? "0" + String(param1) : String(param1);
  }

  onClick(param1: MouseEvent): void {
    SoundManager.instance.play("003");
    CalendarManager.getInstance().qqOpen(CalendarManager.getInstance().getShowActiveInfo().ActiveID);
    this._LimitAwardButton.setFrame(1);
  }

  _getPoint(): void {
    var _loc2_: Point = null;
    this._pointArray = [];
    var _loc1_: number = 0;
    while (_loc1_ < 5) {
      _loc2_ = ComponentFactory.Instance.creatCustomObject("limitAwardButton.point" + _loc1_);
      this._pointArray.push(_loc2_);
      _loc1_++;
    }
  }

  removeEvent(): void {
    if (this._openLimitAward) {
      this._openLimitAward.removeEventListener(MouseEvent.CLICK, $m(this, "onClick"));
    }
    if (this._timeSprite) {
      this._timeSprite.removeEventListener(MouseEvent.CLICK, $m(this, "onClick"));
    }
    if (this._timer) {
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "timerHandler"));
    }
    if (this._timer) {
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__complete"));
    }
  }

  dispose(): void {
    this.removeEvent();
    if (this._delayText) {
      ObjectUtils.disposeObject(this._delayText);
    }
    this._delayText = null;
    if (this._openLimitAward) {
      ObjectUtils.disposeObject(this._openLimitAward);
    }
    this._openLimitAward = null;
    if (this._LimitAwardButton) {
      ObjectUtils.disposeObject(this._LimitAwardButton);
    }
    this._LimitAwardButton = null;
    if (this.timeText) {
      ObjectUtils.disposeObject(this.timeText);
    }
    this.timeText = null;
    if (this._timeSprite) {
      ObjectUtils.disposeObject(this._timeSprite);
    }
    this._timeSprite = null;
    this._pointArray = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(LimitAwardButton, "LimitAward.LimitAwardButton", {
  fields(this: LimitAwardButton) {
    this._openLimitAward ??= null;
    this._LimitAwardButton ??= null;
    this._delayText ??= null;
    this.timeText ??= null;
    this._eventActives ??= null;
    this.timeDiff ??= 0;
    this.beginTime ??= null;
    this.endTime ??= null;
    this._pointArray ??= null;
    this._timeSprite ??= null;
    this._timer ??= null;
    this._taskShineEffect ??= null;
  },
});
