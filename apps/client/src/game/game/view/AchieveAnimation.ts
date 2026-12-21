// Gerado de `game/view/AchieveAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { AchievNumShape } from "./AchievNumShape";
import { Point } from "@ddt/flash/geom/Point";
import { BitmapManager } from "../../ddt/manager/BitmapManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { FightAchievModel } from "../../ddt/data/FightAchievModel";
import { GlowFilter } from "@ddt/flash/filters/GlowFilter";
import { getTimer } from "@ddt/flash/utils/functions";
import { Event } from "@ddt/flash/events/Event";
import { TweenLite } from "../../com/greensock/TweenLite";
import { Bounce } from "../../com/greensock/easing/Bounce";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { TextField } from "@ddt/flash/text/TextField";
import type { AchievShineShape } from "./AchievShineShape";
import type { BitmapShape } from "../../ddt/display/BitmapShape";

export class AchieveAnimation extends Sprite {
  declare _startY: number;
  declare _startX: number;
  declare _flashTime: number;
  declare _holdTime: number;
  declare _fadeOutTime: number;
  declare _elapsed: number;
  declare _lastTime: number;
  declare _state: number;
  declare _currentAchiev: number;
  declare _num: number;
  declare _achievImage: ScaleFrameImage;
  declare _numShape: AchievNumShape;
  declare _center: Point;
  declare _holdTimeField: TextField;
  declare _shine: AchievShineShape;
  declare _shineTime: number;
  declare _interval: number;
  declare _show: boolean;
  declare _start: number;
  declare _achiev: number;
  declare _bitmapMgr: BitmapManager;
  declare _achievShape: BitmapShape;

  static readonly Show: number = 1;
  static readonly Hold: number = 2;
  static readonly Hide: number = -1;

  constructor(param1: number, param2: number, param3: number, param4: number) {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    super();
    $init(this);
    this._interval = param3;
    this._start = param4;
    this._achiev = param1;
    this._num = param2;
    this._bitmapMgr = BitmapManager.getBitmapMgr(BitmapManager.GameView);
    this._shine = ComponentFactory.Instance.creatCustomObject("AchievShineShape");
    this.addChild(this._shine);
    this._achievShape = this._bitmapMgr.creatBitmapShape("asset.game.achiev" + this._achiev);
    this.addChild(this._achievShape);
    this._startX = StageReferance.stageWidth;
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this._numShape = new AchievNumShape();
    this.addChild(this._numShape);
  }

  dispose(): void {
    this.kill();
    if (this._bitmapMgr) {
      ObjectUtils.disposeObject(this._bitmapMgr);
      this._bitmapMgr = null;
    }
    if (this._numShape) {
      ObjectUtils.disposeObject(this._numShape);
      this._numShape = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._achievShape) {
      ObjectUtils.disposeObject(this._achievShape);
      this._achievShape = null;
    }
  }

  drawNum(): void {
    this._numShape.drawNum(this._num);
    this._numShape.filters = [new GlowFilter(FightAchievModel.getInstance().getAchievColor(this._achiev), 1, 10, 10, 3)];
    this._numShape.x = this._center.x - (this._numShape.width >> 1);
    this._numShape.y = this._center.y - (this._numShape.height >> 1);
  }

  flash(): void {
    this.alpha = 0;
    this._state = AchieveAnimation.Show;
    this._show = true;
  }

  flashComplete(): void {
    this._lastTime = getTimer();
    this._elapsed = 0;
    this._state = AchieveAnimation.Hold;
    StageReferance.stage.addEventListener(Event.ENTER_FRAME, $m(this, "__holdFrame"));
    if (!FightAchievModel.getInstance().isNumAchiev(this._achiev)) {
      this._shine.setColor(FightAchievModel.getInstance().getAchievColor(this._achiev));
      TweenLite.to(this._shine, this._shineTime, { "alpha": 1, "yoyo": true, "repeat": 1, "onComplete": $m(this, "shineComplete") });
    }
  }

  shineComplete(): void {
    this._shine.alpha = 0;
  }

  __holdFrame(param1: Event): void {
    var _loc2_: number = getTimer();
    this._elapsed += _loc2_ - this._lastTime;
    if (this._elapsed >= this._holdTime * 1000) {
      this.holdComplete();
      return;
    }
    this._lastTime = _loc2_;
  }

  holdComplete(): void {
    StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "__holdFrame"));
    this.fadeOut();
  }

  fadeOut(): void {
    this._state = AchieveAnimation.Hide;
    TweenLite.to(this, this._fadeOutTime, { "alpha": 0, "onComplete": $m(this, "fadeOutComplete") });
  }

  fadeOutComplete(): void {
    this._numShape.visible = false;
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  kill(): void {
    StageReferance.stage.removeEventListener(Event.ENTER_FRAME, $m(this, "__holdFrame"));
    TweenLite.killTweensOf(this);
    TweenLite.killTweensOf(this._shine);
    this._numShape.visible = false;
    this._shine.alpha = 0;
    this._show = false;
  }

  play(): void {
    this.x = this.width;
    this.alpha = 0;
    this._state = AchieveAnimation.Show;
    this._show = true;
    if (FightAchievModel.getInstance().isNumAchiev(this._achiev)) {
      this.drawNum();
    }
    TweenLite.to(this, this._flashTime, { "x": 0, "alpha": 1, "onComplete": $m(this, "flashComplete"), "ease": $m(Bounce, "easeOut") });
    this._show = true;
  }

  get state(): number {
    return this._state;
  }

  set startY(param1: number) {
    param1 |= 0;
    this._startY = param1;
    this.y = this._startY;
  }

  set numCenter(param1: string) {
    var _loc2_: any[] = param1.split(",");
    this._center.x = Number(_loc2_[0]);
    this._center.y = Number(_loc2_[1]);
  }

  set time(param1: string) {
    var _loc2_: any[] = param1.split(",");
    if (_loc2_.length == 4) {
      this._flashTime = _loc2_[0] > 0 ? Number(Number(_loc2_[0])) : Number(Number(0.6));
      this._holdTime = _loc2_[1] > 0 ? Number(Number(_loc2_[1])) : Number(Number(2));
      this._fadeOutTime = _loc2_[2] > 0 ? Number(Number(_loc2_[2])) : Number(Number(0.6));
      this._shineTime = _loc2_[3] > 0 ? Number(Number(_loc2_[3])) : Number(Number(0.6));
      return;
    }
    throw new Error("在初始化小成就动画时传入了错误的时间值。");
  }

  get interval(): number {
    return this._interval;
  }

  get show(): boolean {
    return this._show;
  }

  get delay(): number {
    return this._start + this._interval;
  }

  get id(): number {
    return this._achiev;
  }

  setNum(param1: number): void {
    param1 |= 0;
    this._num = param1 > 0 ? int(int(param1)) : int(int(0));
    this.drawNum();
    if (this._state == AchieveAnimation.Hold) {
      this._elapsed = 0;
    }
  }

  get height(): number {
    return this._achievShape.height;
  }

  set y(param1: number) {
    param1 = +param1;
    super.y = param1;
  }

  set height(value: any) { super.height = value; }
  get y(): any { return super.y; }
}
$class(AchieveAnimation, "game.view.AchieveAnimation", {
  implements: [Disposeable],
  fields(this: AchieveAnimation) {
    this._startY ??= 0;
    this._startX ??= 0;
    this._flashTime ??= NaN;
    this._holdTime ??= NaN;
    this._fadeOutTime ??= NaN;
    this._elapsed ??= 0;
    this._lastTime ??= 0;
    this._state = -1;
    this._currentAchiev ??= 0;
    this._num = 0;
    this._achievImage ??= null;
    this._numShape ??= null;
    this._center ??= null;
    this._holdTimeField ??= null;
    this._shine ??= null;
    this._shineTime ??= NaN;
    this._interval = -1;
    this._show = false;
    this._start = 0;
    this._achiev ??= 0;
    this._bitmapMgr ??= null;
    this._achievShape ??= null;
    this._center = new Point();
  },
  describe: "a:state:int:readonly;a:startY:int:writeonly;a:numCenter:String:writeonly;a:time:String:writeonly;a:interval:int:readonly;a:show:Boolean:readonly;a:delay:int:readonly;a:id:int:readonly;a:height:Number:readonly;a:y:Number:writeonly",
});
