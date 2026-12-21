// Gerado de `littleGame/object/BigBoguInhaled.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $keys, $m, int } from "@ddt/flash/as3";
import { NormalBoguInhaled } from "./NormalBoguInhaled";
import { ScoreShape } from "../view/ScoreShape";
import { LittleObjectType } from "../data/LittleObjectType";
import { Event } from "@ddt/flash/events/Event";
import { ClassUtils } from "../../com/pickgliss/utils/ClassUtils";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { StageReferance } from "../../com/pickgliss/toplevel/StageReferance";
import { ChatManager } from "../../ddt/manager/ChatManager";
import { LittleGameManager } from "../LittleGameManager";
import { Timer } from "@ddt/flash/utils/Timer";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { TweenLite } from "../../com/greensock/TweenLite";
import { Bounce } from "../../com/greensock/easing/Bounce";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { PriceShape } from "../view/PriceShape";
import type { SoundChannel } from "@ddt/flash/media/SoundChannel";
import type { Graphics } from "@ddt/flash/display/Graphics";
import type { ILittleObject } from "../interfaces/ILittleObject";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BigBoguInhaled extends NormalBoguInhaled {
  declare _clickSoundChannel: SoundChannel;
  declare _soundPlaying: boolean;
  declare _scoreShape: ScoreShape;
  declare _soundPlayVer: number;
  declare _scoreTween: boolean;
  declare now$BigBoguInhaled: Date;
  declare _startTime$BigBoguInhaled: number;

  constructor() {
    super();
  }

  get type(): string {
    return LittleObjectType.BigBoguInhaled;
  }

  removeEvent(): void {
    super.removeEvent();
    if (this._clickSoundChannel) {
      this._clickSoundChannel.removeEventListener(Event.SOUND_COMPLETE, $m(this, "__soundComplete"));
    }
  }

  drawInhaleAsset(): void {
    this._inhaleAsset = ClassUtils.CreatInstance("asset.littleGame.BigInhale");
    this._inhaleAsset.x = 526;
    this._inhaleAsset.y = 324;
    this.addChild(this._inhaleAsset);
    this._inhaleAsset.mouseEnabled = false;
    this._inhaleAsset.mouseChildren = false;
    this._inhaleAsset.addEventListener(Event.ENTER_FRAME, $m(this, "__inhaleOnFrame"));
    this._inhaleAsset.gotoAndPlay("born");
    SoundManager.instance.play("163");
  }

  __inhaleOnFrame(event: Event): void {
    var movie: MovieClip = $as(event.currentTarget, MovieClip);
    if (movie.currentFrameLabel == "bornEnd") {
      this.start();
    }
    else if (movie.currentFrame >= movie.totalFrames) {
      ObjectUtils.disposeObject(movie);
      this.complete();
    }
  }

  drawBackground(): void {
    var g: Graphics = this.graphics;
    g.beginFill(0, 0.8);
    g.drawRect(0, 0, StageReferance.stageWidth, StageReferance.stageHeight);
    g.endFill();
  }

  execute(): void {
    var key: any = null;
    var obj: ILittleObject = null;
    this.drawBackground();
    this.drawMark();
    this.lockLivings();
    this._scene.selfInhaled = true;
    ChatManager.Instance.focusFuncEnabled = false;
    var objects: Dictionary = this._scene.littleObjects;
    for (key of $keys(objects)) {
      obj = objects.get(key);
      if (obj.type == LittleObjectType.BoguGiveup) {
        this._scene.removeObject(obj);
      }
    }
    LittleGameManager.Instance.mainStage.addChild(this);
    this._timer = new Timer(1000, this._time);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__mark"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__markComplete"));
    this._timer.start();
  }

  scoreTweenComplete(): void {
    this._scoreTween = false;
  }

  priceTweenIn(shape: DisplayObject): void {
    TweenLite.to(shape, 0.2, { "delay": 2, "alpha": 1, "y": shape.y - shape.height * 2, "ease": $m(Bounce, "easeOut"), "onComplete": $m(ObjectUtils, "disposeObject"), "onCompleteParams": [shape] });
  }

  __soundComplete(event: Event): void {
    this._soundPlaying = false;
    event.currentTarget.removeEventListener(Event.SOUND_COMPLETE, $m(this, "__soundComplete"));
    if (this._soundPlayVer < this._clickCount && this._running) {
      this._clickSoundChannel = SoundManager.instance.play("164");
      if (this._clickSoundChannel) {
        this._clickSoundChannel.addEventListener(Event.SOUND_COMPLETE, $m(this, "__soundComplete"));
      }
      this._soundPlaying = true;
      this._soundPlayVer = this._clickCount;
    }
  }

  __click(event: MouseEvent): void {
    var _now: Date = new Date();
    var _CheckTime: number = _now.time;
    var milis: number = _CheckTime - this._startTime$BigBoguInhaled;
    if (milis < 60) {
      _now = new Date();
      this._startTime$BigBoguInhaled = _now.time;
    }
    else {
      _now = new Date();
      this._startTime$BigBoguInhaled = _now.time;
      var priceShape: PriceShape = null;
      ++this._clickCount;
      if (this._inhaleAsset) {
        this._inhaleAsset["admit"]["water"].gotoAndStop(int(this._inhaleAsset["admit"]["water"].totalFrames * this._clickCount / this._totalClick));
        this._inhaleAsset["admit"].play();
      }
      this._score = int(this._totalScore * this._clickCount / this._totalClick);
      var price: number = 0;
      if (this._scoreShape) {
        this._scoreShape.setScore(this._score);
      }
      else {
        this._scoreShape = new ScoreShape(1);
        this._scoreShape.y = StageReferance.stageHeight - this._scoreShape.height >> 1;
        this._scoreShape.setScore(this._score);
        this.addChild(this._scoreShape);
      }
      if (!this._scoreTween) {
        this._scoreShape.alpha = 0;
        this._scoreShape.x = 200;
        this._scoreTween = true;
        TweenLite.to(this._scoreShape, 0.3, { "alpha": 1, "x": 300, "ease": $m(Bounce, "easeOut"), "onComplete": $m(this, "scoreTweenComplete") });
        SoundManager.instance.stop("164");
        SoundManager.instance.play("164");
      }
      if (this._clickCount >= this._totalClick) {
        this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
        price = int(this._totalScore * 0.2);
        priceShape = new PriceShape(price);
        priceShape.alpha = 0;
        priceShape.x = 300;
        priceShape.y = this._scoreShape.y;
        this.addChild(priceShape);
        TweenLite.to(priceShape, 0.2, { "delay": 0.2, "alpha": 1, "y": priceShape.y - priceShape.height - 20, "onComplete": $m(this, "priceTweenIn"), "onCompleteParams": [priceShape] });
        this._target.dieing = true;
      }
      this._score += price;
    }
    _now = new Date();
    this._startTime$BigBoguInhaled = _now.time;
    //baolt end check click
  }

  complete(): void {
    LittleGameManager.Instance.sendScore(this._score, this._target.id);
    if (this._inhaleAsset) {
      this._inhaleAsset.removeEventListener(Event.ENTER_FRAME, $m(this, "__inhaleOnFrame"));
    }
    this._running = false;
    this.dispose();
  }

  start(): void {
    this._inhaleAsset.gotoAndPlay("stand");
    if (this._timer) {
      this._timer.start();
    }
    this.addEvent();
  }

  __markComplete(event: TimerEvent): void {
    var timer: Timer = $as(event.currentTarget, Timer);
    timer.removeEventListener(TimerEvent.TIMER, $m(this, "__mark"));
    timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__markComplete"));
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__click"));
    this._inhaleAsset.gotoAndPlay("out");
  }

  dispose(): void {
    this._removed = true;
    if (this._running) {
      return;
    }
    if (this._self) {
      this._self.doAction("stand");
      this._self.MotionState = 2;
      this._self.inhaled = false;
    }
    this.releaseLivings();
    super.dispose();
  }

}
$class(BigBoguInhaled, "littleGame.object.BigBoguInhaled", {
  fields(this: BigBoguInhaled) {
    this._clickSoundChannel ??= null;
    this._soundPlaying = false;
    this._scoreShape ??= null;
    this._soundPlayVer ??= 0;
    this._scoreTween = false;
    this.now$BigBoguInhaled = new Date();
    this._startTime$BigBoguInhaled = this.now$BigBoguInhaled.time;
  },
  describe: "a:type:String:readonly",
});
