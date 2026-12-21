// Gerado de `game/view/experience/ExpTweenManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { TimelineMax } from "../../../com/greensock/TimelineMax";
import type { TweenCore } from "../../../com/greensock/core/TweenCore";

export class ExpTweenManager {
  declare isPlaying: boolean;
  declare _timeline: TimelineMax;
  declare _tweens: TweenCore[];

  static _instance: ExpTweenManager = null;

  constructor() {
    $init(this);
    this.init();
  }

  static get Instance(): ExpTweenManager {
    if (!ExpTweenManager._instance) {
      ExpTweenManager._instance = new ExpTweenManager();
    }
    return ExpTweenManager._instance;
  }

  init(): void {
    this._timeline = new TimelineMax();
    this._timeline.autoRemoveChildren = true;
    this._timeline.stop();
    this._tweens = [];
  }

  appendTween(param1: TweenCore, param2: number = 0, param3: any = null): void {
    param2 = +param2;
    this._tweens.push(param1);
    this._timeline.append(param1, param2);
    if (param3 != null) {
      if (param3.onStart != null && param3.onStartParams != null) {
        param1.vars.onStart = param3.onStart;
        param1.vars.onStartParams = param3.onStartParams;
      }
      else if (param3.onStart != null) {
        param1.vars.onStart = param3.onStart;
      }
      if (param3.onComplete != null && param3.onCompleteParams != null) {
        param1.vars.onComplete = param3.onComplete;
        param1.vars.onCompleteParams = param3.onCompleteParams;
      }
      else if (param3.onComplete != null) {
        param1.vars.onComplete = param3.onComplete;
      }
    }
  }

  startTweens(): void {
    this._timeline.play();
  }

  completeTweens(): void {
    this._timeline.timeScale = 100;
  }

  speedRecover(): void {
    this._timeline.timeScale = 1;
  }

  deleteTweens(): void {
    var _loc1_: TweenCore = null;
    this._timeline.stop();
    while (this._tweens.length > 0) {
      _loc1_ = this._tweens.shift();
      _loc1_.kill();
      _loc1_ = null;
    }
    this._tweens = [];
    this._timeline.kill();
    this._timeline.clear();
    this._timeline.totalProgress = 0;
    this._timeline = new TimelineMax();
  }

}
$class(ExpTweenManager, "game.view.experience.ExpTweenManager", {
  fields(this: ExpTweenManager) {
    this.isPlaying ??= false;
    this._timeline ??= null;
    this._tweens ??= null;
  },
  describe: "v:isPlaying:Boolean",
});
