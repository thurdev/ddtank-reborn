// Gerado de `times/view/TimesPicGroup.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TimesPicBase } from "./TimesPicBase";
import { TimesPicInfo } from "../data/TimesPicInfo";
import { Timer } from "@ddt/flash/utils/Timer";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { TimerEvent } from "@ddt/flash/events/TimerEvent";
import { TimesController } from "../TimesController";
import { TimesEvent } from "../data/TimesEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";

export class TimesPicGroup extends Sprite {
  declare _pics: TimesPicBase[];
  declare _infos: TimesPicInfo[];
  declare _currentIdx: number;
  declare _maxIdx: number;
  declare _picType: string;
  declare _timer: Timer;

  constructor(param1: TimesPicInfo[]) {
    super();
    $init(this);
    this._infos = param1;
    this.init();
    this.initEvent();
  }

  init(): void {
    this._pics = [];
    this._timer = new Timer(5000);
    this._maxIdx = this._infos.length;
    var _loc1_: number = 0;
    while (_loc1_ < this._maxIdx) {
      this._pics.push(new TimesPicBase(this._infos[_loc1_]));
      this._pics[_loc1_].load();
      _loc1_++;
    }
    this.addChild(this._pics[this._currentIdx]);
  }

  initEvent(): void {
    this.addEventListener(MouseEvent.CLICK, $m(this, "__onPicClick"));
    if (this._infos && this._infos[0] && this._infos[0].type == TimesPicInfo.BIG) {
      this.addEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseOver"));
      this.addEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseOut"));
      this._timer.addEventListener(TimerEvent.TIMER, $m(this, "__onTick"));
      this._timer.start();
    }
  }

  __onMouseOut(param1: MouseEvent): void {
    if (this._timer && !this._timer.running) {
      this._timer.start();
    }
  }

  __onMouseOver(param1: MouseEvent): void {
    if (this._timer && this._timer.running) {
      this._timer.stop();
    }
  }

  __onPicClick(param1: MouseEvent): void {
    if (this._infos[this._currentIdx].type == TimesPicInfo.BIG || this._infos[this._currentIdx].type == TimesPicInfo.SMALL) {
      TimesController.Instance.dispatchEvent(new TimesEvent(TimesEvent.GOTO_CONTENT, this._infos[this._currentIdx]));
    }
  }

  __onTick(param1: TimerEvent): void {
    if (this._currentIdx == this._maxIdx - 1) {
      this.currentIdx = 0;
    }
    else {
      ++this.currentIdx;
    }
    this.dispatchEvent(new Event(Event.CHANGE));
  }

  get currentIdx(): number {
    return this._currentIdx;
  }

  set currentIdx(param1: number) {
    param1 |= 0;
    if (this.contains(this._pics[this._currentIdx])) {
      this.removeChild(this._pics[this._currentIdx]);
    }
    this._currentIdx = param1;
    this._timer.reset();
    this._timer.start();
    this.load(this._currentIdx);
    this.addChild(this._pics[this._currentIdx]);
  }

  get currentInfo(): TimesPicInfo {
    return this._infos[this._currentIdx];
  }

  set picType(param1: string) {
    this._picType = param1;
    var _loc2_: number = 0;
    while (_loc2_ < this._maxIdx) {
      this._infos[_loc2_].type = param1;
      _loc2_++;
    }
  }

  load(param1: number): void {
    param1 |= 0;
    this.tryLoad(param1);
    this.tryLoad(param1 + 1);
    this.tryLoad(param1 + 2);
  }

  tryLoad(param1: number): void {
    param1 |= 0;
    if (param1 >= this._pics.length) {
      return;
    }
    if (param1 < this._pics.length && this._pics[param1]) {
      this._pics[param1].load();
    }
  }

  dispose(): void {
    this.removeEventListener(MouseEvent.CLICK, $m(this, "__onPicClick"));
    if (this._infos && this._infos[0] && this._infos[0].type == TimesPicInfo.BIG) {
      this.removeEventListener(MouseEvent.ROLL_OVER, $m(this, "__onMouseOver"));
      this.removeEventListener(MouseEvent.ROLL_OUT, $m(this, "__onMouseOut"));
    }
    var _loc1_: number = 0;
    while (_loc1_ < this._pics.length) {
      ObjectUtils.disposeObject(this._pics[_loc1_]);
      this._pics[_loc1_] = null;
      _loc1_++;
    }
    this._infos = null;
    this._pics = null;
    if (this._timer) {
      this._timer.stop();
      this._timer.removeEventListener(TimerEvent.TIMER, $m(this, "__onTick"));
      this._timer = null;
    }
  }

}
$class(TimesPicGroup, "times.view.TimesPicGroup", {
  implements: [Disposeable],
  fields(this: TimesPicGroup) {
    this._pics ??= null;
    this._infos ??= null;
    this._currentIdx ??= 0;
    this._maxIdx ??= 0;
    this._picType ??= null;
    this._timer ??= null;
  },
  describe: "a:currentIdx:int:readwrite;a:currentInfo:times.data::TimesPicInfo:readonly;a:picType:String:writeonly",
});
