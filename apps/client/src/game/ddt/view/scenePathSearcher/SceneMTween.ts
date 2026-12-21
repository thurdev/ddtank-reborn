// Gerado de `ddt/view/scenePathSearcher/SceneMTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Event } from "@ddt/flash/events/Event";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class SceneMTween extends EventDispatcher {
  declare _obj: DisplayObject;
  declare _prop: string;
  declare _prop2: string;
  declare _isPlaying: boolean;
  declare _finish: number;
  declare _finish2: number;
  declare vectors: number;
  declare vectors2: number;
  declare currentCount: number;
  declare repeatCount: number;
  declare _time: number;

  static readonly FINISH: string = "finish";
  static readonly CHANGE: string = "change";
  static readonly START: string = "start";
  static readonly STOP: string = "stop";

  constructor(param1: DisplayObject) {
    super();
    $init(this);
    this._obj = param1;
  }

  onEnterFrame(param1: Event): void {
    this._obj[this._prop] += this.vectors / this.repeatCount;
    if (this._prop2) {
      this._obj[this._prop2] += this.vectors2 / this.repeatCount;
    }
    ++this.currentCount;
    if (this.currentCount >= this.repeatCount) {
      this.stop();
      $dset(this._obj, this._prop, this._finish);
      if (this._prop2) {
        $dset(this._obj, this._prop2, this._finish2);
      }
      this.dispatchEvent(new Event(SceneMTween.FINISH));
    }
    this.dispatchEvent(new Event(SceneMTween.CHANGE));
  }

  start(param1: number, param2: string, param3: number, param4: string = null, param5: number = 0): void {
    param1 = +param1; param3 = +param3; param5 = +param5;
    if (this._isPlaying) {
      this.stop();
    }
    this._time = param1;
    this._prop = param2;
    this._finish = param3;
    this._finish2 = param5;
    this._prop2 = param4;
    this.currentCount = 0;
    this.vectors = this._finish - this._obj[this._prop];
    if (this._prop2) {
      this.vectors2 = this._finish2 - this._obj[this._prop2];
    }
    else {
      this._finish2 = 0;
    }
    this.startGo();
  }

  startGo(): void {
    if (this._isPlaying) {
      this.stop();
    }
    this.repeatCount = this._time / 1000 * 25;
    this._obj.removeEventListener(Event.ENTER_FRAME, $m(this, "onEnterFrame"));
    this._obj.addEventListener(Event.ENTER_FRAME, $m(this, "onEnterFrame"));
    this._isPlaying = true;
    this.dispatchEvent(new Event(SceneMTween.START));
  }

  stop(): void {
    this._obj.removeEventListener(Event.ENTER_FRAME, $m(this, "onEnterFrame"));
    this._isPlaying = false;
    this.dispatchEvent(new Event(SceneMTween.STOP));
  }

  dispose(): void {
    this.stop();
    this._obj = null;
  }

  get isPlaying(): boolean {
    return this._isPlaying;
  }

  set time(param1: number) {
    param1 = +param1;
    this._time = param1;
  }

}
$class(SceneMTween, "ddt.view.scenePathSearcher.SceneMTween", {
  fields(this: SceneMTween) {
    this._obj ??= null;
    this._prop ??= null;
    this._prop2 ??= null;
    this._isPlaying ??= false;
    this._finish ??= NaN;
    this._finish2 ??= NaN;
    this.vectors ??= NaN;
    this.vectors2 ??= NaN;
    this.currentCount ??= NaN;
    this.repeatCount ??= NaN;
    this._time ??= NaN;
  },
  describe: "a:isPlaying:Boolean:readonly;a:time:Number:writeonly",
});
