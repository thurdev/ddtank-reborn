// Gerado de `game/view/SelfMarkBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $keys, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { BlurFilter } from "@ddt/flash/filters/BlurFilter";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { LivingEvent } from "../../ddt/events/LivingEvent";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { KeyboardManager } from "../../org/aswing/KeyboardManager";
import { KeyboardEvent } from "@ddt/flash/events/KeyboardEvent";
import { SoundManager } from "../../ddt/manager/SoundManager";
import { GameManager } from "../GameManager";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { TweenLite } from "../../com/greensock/TweenLite";
import { KeyStroke } from "../../org/aswing/KeyStroke";
import { NewHandGuideManager } from "../../trainer/controller/NewHandGuideManager";
import { Shape } from "@ddt/flash/display/Shape";
import type { LocalPlayer } from "../model/LocalPlayer";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { SkipButton } from "./SkipButton";
import type { DisplayObjectContainer } from "@ddt/flash/display/DisplayObjectContainer";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class SelfMarkBar extends Sprite {
  declare _self: LocalPlayer;
  declare _timer: Timer;
  declare _nums: DisplayObject[];
  declare _numContainer: Sprite;
  declare _alreadyTime: number;
  declare _animateFilter: BlurFilter;
  declare _scale: number;
  declare _skipButton: SkipButton;
  declare _container: DisplayObjectContainer;
  declare _numDic: Dictionary;
  declare _enabled: boolean;

  constructor(param1: LocalPlayer, param2: DisplayObjectContainer) {
    super();
    $init(this);
    this._self = param1;
    this._container = param2;
    this._numContainer = new Sprite();
    this._numContainer.mouseEnabled = false;
    this._numContainer.mouseChildren = false;
    this.addChild(this._numContainer);
    this._skipButton = ComponentFactory.Instance.creatCustomObject("SkipButton");
    this._skipButton.x = -this._skipButton.width >> 1;
    this._skipButton.y = 70;
    this.addChild(this._skipButton);
    this.creatNums();
    this.addEvent();
  }

  creatNums(): void {
    var _loc1_: Bitmap = null;
    var _loc2_: number = 0;
    while (_loc2_ < 10) {
      _loc1_ = ComponentFactory.Instance.creatBitmap("asset.game.mark.Blue" + _loc2_);
      this._numDic.set("Blue" + _loc2_, _loc1_);
      _loc2_++;
    }
    var _loc3_: number = 0;
    while (_loc3_ < 5) {
      _loc1_ = ComponentFactory.Instance.creatBitmap("asset.game.mark.Red" + _loc3_);
      this._numDic.set("Red" + _loc3_, _loc1_);
      _loc3_++;
    }
  }

  addEvent(): void {
    this._self.addEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackChanged"));
    this._self.addEventListener(LivingEvent.BEGIN_SHOOT, $m(this, "__beginShoot"));
    this._skipButton.addEventListener(MouseEvent.CLICK, $m(this, "__skip"));
    KeyboardManager.getInstance().addEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  __skip(param1: MouseEvent): void {
    SoundManager.instance.play("008");
    if (this._skipButton.enabled) {
      this.skip();
    }
  }

  removeEvent(): void {
    this._self.removeEventListener(LivingEvent.ATTACKING_CHANGED, $m(this, "__attackChanged"));
    this._self.removeEventListener(LivingEvent.BEGIN_SHOOT, $m(this, "__beginShoot"));
    this._skipButton.removeEventListener(MouseEvent.CLICK, $m(this, "__skip"));
    KeyboardManager.getInstance().removeEventListener(KeyboardEvent.KEY_DOWN, $m(this, "__keyDown"));
  }

  __beginShoot(param1: LivingEvent): void {
    this.pause();
    this._skipButton.enabled = false;
  }

  __attackChanged(param1: LivingEvent): void {
    if (this._self.isAttacking && GameManager.Instance.Current.currentLiving && GameManager.Instance.Current.currentLiving.isSelf) {
      this.startup(this._self.turnTime);
    }
    else {
      this.pause();
    }
  }

  dispose(): void {
    var _loc1_: any = null;
    this.removeEvent();
    this.shutdown();
    this.clear();
    if (this._skipButton) {
      ObjectUtils.disposeObject(this._skipButton);
      this._skipButton = null;
    }
    for (_loc1_ of $keys(this._numDic)) {
      ObjectUtils.disposeObject(this._numDic.get(_loc1_));
      this._numDic.delete(_loc1_);
    }
    if (this._numContainer) {
      ObjectUtils.disposeObject(this._numContainer);
      this._numContainer = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  startup(param1: number): void {
    param1 |= 0;
    if (!this._enabled) {
      return;
    }
    this._skipButton.enabled = true;
    this._alreadyTime = param1;
    this.__mark(null);
    this._timer = new Timer(1000, param1);
    this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__mark"));
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__markComplete"));
    this._timer.start();
    this._container.addChild(this);
    this._animateFilter.blurX = 40;
    this.filters = [this._animateFilter];
    TweenLite.to(this._animateFilter, 0.3, { "blurX": 0, "onUpdate": $m(this, "tweenRender"), "onComplete": $m(this, "tweenComplete") });
  }

  __keyDown(param1: KeyboardEvent): void {
    if (param1.keyCode == KeyStroke.VK_P.getCode() && this._self.isAttacking && NewHandGuideManager.Instance.mapID != 111) {
      SoundManager.instance.play("008");
      this.skip();
    }
  }

  pause(): void {
    if (this._timer) {
      this._timer.stop();
    }
  }

  shutdown(): void {
    if (this._timer) {
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__mark"));
      this._timer.removeEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "__markComplete"));
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  clear(): void {
    var _loc1_: DisplayObject = this._nums.shift();
    while (_loc1_) {
      if (_loc1_.parent) {
        _loc1_.parent.removeChild(_loc1_);
      }
      _loc1_ = this._nums.shift();
    }
  }

  skip(): void {
    this.pause();
    this._self.skip();
  }

  tweenRender(): void {
    this.filters = [this._animateFilter];
  }

  tweenComplete(): void {
    this.filters = null;
  }

  __markComplete(param1: TimerEvent): void {
    this.shutdown();
    this._self.skip();
  }

  get runnning(): boolean {
    return this._timer != null && this._timer.running;
  }

  set enabled(param1: boolean) {
    if (this._enabled != param1) {
      this._enabled = param1;
      if (this._enabled && this.runnning) {
        this._container.addChild(this);
      }
      else {
        this.shutdown();
      }
    }
  }

  __mark(param1: TimerEvent): void {
    var _loc3_: DisplayObject = null;
    var _loc4_: Shape = null;
    _loc3_ = null;
    _loc4_ = null;
    var _loc5_: BitmapData = null;
    var _loc6_: Graphics = null;
    var _loc7_: number = NaN;
    TweenLite.killTweensOf(this);
    this.clear();
    --this._alreadyTime;
    var _loc2_: string = this._alreadyTime.toString();
    if (this._alreadyTime > 9) {
      if (this._alreadyTime % 11 == 0) {
        _loc3_ = this._numDic.get("Blue" + _loc2_.substr(0, 1));
        _loc3_.x = 0;
        this._numContainer.addChild(_loc3_);
        this._nums.push(_loc3_);
        _loc4_ = new Shape();
        _loc5_ = this._numDic.get("Blue" + _loc2_.substr(0, 1)).bitmapData;
        _loc6_ = _loc4_.graphics;
        _loc6_.beginBitmapFill(_loc5_);
        _loc6_.drawRect(0, 0, _loc5_.width, _loc5_.height);
        _loc6_.endFill();
        _loc4_.x = this._nums[0].width;
        this._numContainer.addChild(_loc4_);
        this._nums.push(_loc4_);
        this._numContainer.x = -this._numContainer.width >> 1;
      }
      else {
        _loc3_ = this._numDic.get("Blue" + _loc2_.substr(0, 1));
        _loc3_.x = 0;
        this._numContainer.addChild(_loc3_);
        this._nums.push(_loc3_);
        _loc3_ = this._numDic.get("Blue" + _loc2_.substr(1, 1));
        _loc3_.x = this._nums[0].width;
        this._numContainer.addChild(_loc3_);
        this._nums.push(_loc3_);
        this._numContainer.x = -this._numContainer.width >> 1;
      }
      SoundManager.instance.play("014");
    }
    else {
      if (this._alreadyTime < 0) {
        return;
      }
      if (this._alreadyTime <= 4) {
        _loc3_ = this._numDic.get("Red" + _loc2_);
        (_loc3_ as Bitmap).smoothing = true;
        this._numContainer.addChild(_loc3_);
        this._nums.push(_loc3_);
        SoundManager.instance.stop("067");
        SoundManager.instance.play("067");
        _loc7_ = this._scale - 1;
        this._numContainer.x = -this._numContainer.width * this._scale >> 1;
        this._numContainer.y = -this._numContainer.height * _loc7_ >> 1;
        this._numContainer.scaleX = this._numContainer.scaleY = this._scale;
        TweenLite.to(this._numContainer, 0.2, { "x": -_loc3_.width >> 1, "y": 0, "scaleX": 1, "scaleY": 1 });
      }
      else {
        _loc3_ = this._numDic.get("Blue" + _loc2_);
        if (_loc3_) {
          _loc3_.x = 0;
          this._numContainer.addChild(_loc3_);
          this._numContainer.x = -this._numContainer.width >> 1;
          this._nums.push(_loc3_);
        }
        SoundManager.instance.play("014");
      }
    }
  }

}
$class(SelfMarkBar, "game.view.SelfMarkBar", {
  implements: [Disposeable],
  fields(this: SelfMarkBar) {
    this._self ??= null;
    this._timer ??= null;
    this._nums ??= null;
    this._numContainer ??= null;
    this._alreadyTime ??= 0;
    this._animateFilter ??= null;
    this._scale = 2;
    this._skipButton ??= null;
    this._container ??= null;
    this._numDic ??= null;
    this._enabled = true;
    this._nums = [];
    this._animateFilter = new BlurFilter();
    this._numDic = new Dictionary();
  },
  describe: "a:runnning:Boolean:readonly;a:enabled:Boolean:writeonly",
});
