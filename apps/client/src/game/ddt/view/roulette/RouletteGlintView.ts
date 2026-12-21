// Gerado de `ddt/view/roulette/RouletteGlintView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../../com/pickgliss/ui/core/Disposeable";
import { Timer } from "@ddt/flash/utils/Timer";
import { MovieClip } from "@ddt/flash/display/MovieClip";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";

export class RouletteGlintView extends Sprite {
  declare _timer: Timer;
  declare _glintType: number;
  declare _pointArray: any[];
  declare _bigGlintSprite: MovieClip;
  declare _glintArray: MovieClip[];

  static readonly BIGGLINTCOMPLETE: string = "bigGlintComplete";

  constructor(param1: any[]) {
    super();
    $init(this);
    this.init();
    this.initEvent();
    this._pointArray = param1;
  }

  init(): void {
    this.mouseEnabled = false;
    this.mouseChildren = false;
    this._timer = new Timer(100, 1);
    this._timer.stop();
    this._glintArray = [];
  }

  initEvent(): void {
    this._timer.addEventListener(TimerEvent.TIMER_COMPLETE, $m(this, "_timerComplete"));
  }

  _timerComplete(param1: TimerEvent): void {
    this._timer.stop();
    this._clearGlint();
  }

  _restartTimer(param1: number): void {
    param1 |= 0;
    this._timer.delay = param1;
    this._timer.reset();
    this._timer.start();
  }

  showOneCell(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    var _loc3_: MovieClip = null;
    this.glintType = 1;
    if (param1 >= 0 && param1 <= 17) {
      _loc3_ = ComponentFactory.Instance.creat("asset.awardSystem.roulette.GlintAsset");
      _loc3_.x = Number(this._pointArray[param1].x);
      _loc3_.y = Number(this._pointArray[param1].y);
      this.addChild(_loc3_);
      this._glintArray.push(_loc3_);
      this._restartTimer(param2);
    }
  }

  showTwoStep(param1: number): void {
    param1 |= 0;
    this.glintType = 2;
    this.showAllCell();
    this.showBigGlint();
    this._restartTimer(param1);
  }

  showAllCell(): void {
    var _loc2_: MovieClip = null;
    _loc2_ = null;
    var _loc1_: number = 0;
    while (_loc1_ <= 17) {
      _loc2_ = ComponentFactory.Instance.creat("asset.awardSystem.roulette.GlintAsset");
      _loc2_.x = Number(this._pointArray[_loc1_].x);
      _loc2_.y = Number(this._pointArray[_loc1_].y);
      this.addChild(_loc2_);
      this._glintArray.push(_loc2_);
      _loc1_++;
    }
  }

  showBigGlint(): void {
    this._bigGlintSprite = ComponentFactory.Instance.creat("asset.awardSystem.roulette.BigGlintAsset");
    this.addChild(this._bigGlintSprite);
  }

  _clearGlint(): void {
    var _loc2_: MovieClip = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._glintArray.length) {
      _loc2_ = $as(this._glintArray[_loc1_], MovieClip);
      this.removeChild(_loc2_);
      _loc1_++;
    }
    if (this._bigGlintSprite) {
      this.removeChild(this._bigGlintSprite);
      this._bigGlintSprite = null;
    }
    this._glintArray.splice(0, this._glintArray.length);
    if (this.glintType == 2) {
      this.dispatchEvent(new Event(RouletteGlintView.BIGGLINTCOMPLETE));
    }
  }

  set glintType(param1: number) {
    param1 |= 0;
    this._glintType = param1;
  }

  get glintType(): number {
    return this._glintType;
  }

  dispose(): void {
    if (this._timer) {
      this._timer.stop();
      this._timer = null;
    }
    if (this._bigGlintSprite) {
      ObjectUtils.disposeObject(this._bigGlintSprite);
    }
    this._bigGlintSprite = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._glintArray.length) {
      ObjectUtils.disposeObject(this._glintArray[_loc1_]);
      _loc1_++;
    }
    this._glintArray.splice(0, this._glintArray.length);
  }

}
$class(RouletteGlintView, "ddt.view.roulette.RouletteGlintView", {
  implements: [Disposeable],
  fields(this: RouletteGlintView) {
    this._timer ??= null;
    this._glintType = 0;
    this._pointArray ??= null;
    this._bigGlintSprite ??= null;
    this._glintArray ??= null;
  },
  describe: "a:glintType:int:readwrite",
});
