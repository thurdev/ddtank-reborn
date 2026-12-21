// Gerado de `road7th/utils/MovieClipWrapper.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { Event } from "@ddt/flash/events/Event";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class MovieClipWrapper extends EventDispatcher {
  declare _movie: MovieClip;
  declare repeat: boolean;
  declare autoDisappear: boolean;
  declare _isDispose: boolean;
  declare _x: number;
  declare _y: number;
  declare _endFrame: number;

  constructor(param1: MovieClip, param2: boolean = false, param3: boolean = false, param4: boolean = false) {
    super();
    $init(this);
    this._movie = param1;
    this.repeat = param4;
    this.autoDisappear = param3;
    if (!param2) {
      this._movie.stop();
      this._movie.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddStage"));
    }
    else {
      this._movie.addEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    }
  }

  __onAddStage(param1: Event): void {
    this._movie.gotoAndStop(1);
  }

  set x(param1: number) {
    param1 |= 0;
    this._x = param1;
    if (this.movie) {
      this.movie.x = param1;
    }
  }

  set y(param1: number) {
    param1 |= 0;
    this._y = param1;
    if (this.movie) {
      this.movie.y = param1;
    }
  }

  get x(): number {
    return this._x;
  }

  get y(): number {
    return this._y;
  }

  gotoAndPlay(param1: any): void {
    this._movie.addEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._movie.gotoAndPlay(param1);
  }

  gotoAndStop(param1: any): void {
    this._movie.addEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._movie.gotoAndStop(param1);
  }

  addFrameScriptAt(param1: number, param2: Function): void {
    param1 = +param1;
    if (param1 == this._movie.framesLoaded) {
      throw new Error("You can\'t add scprit at that frame,The MovieClipWrapper used for COMPLETE event!");
    }
    this._movie.addFrameScript(param1, param2);
  }

  play(): void {
    this._movie.addEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
    this._movie.play();
    if (this._movie.framesLoaded <= 1) {
      this.stop();
    }
  }

  get movie(): MovieClip {
    return this._movie;
  }

  stop(): void {
    this.dispatchEvent(new Event(Event.COMPLETE));
    if (this.autoDisappear) {
      this.dispose();
    }
  }

  __frameHandler(param1: Event): void {
    if (this._movie.currentFrame == this._endFrame || this._movie.currentFrame == this._movie.totalFrames) {
      this.__endFrame();
    }
  }

  __endFrame(): void {
    if (this.repeat) {
      this._movie.gotoAndPlay(1);
    }
    else {
      this.stop();
    }
  }

  set endFrame(param1: number) {
    param1 |= 0;
    this._endFrame = param1;
  }

  dispose(): void {
    if (!this._isDispose) {
      this._movie.removeEventListener(Event.ENTER_FRAME, $m(this, "__frameHandler"));
      this._movie.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddStage"));
      if (this._movie.parent) {
        this._movie.parent.removeChild(this._movie);
      }
      this._movie.stop();
      this._movie = null;
      this._isDispose = true;
    }
  }

}
$class(MovieClipWrapper, "road7th.utils.MovieClipWrapper", {
  implements: [Disposeable],
  fields(this: MovieClipWrapper) {
    this._movie ??= null;
    this.repeat ??= false;
    this.autoDisappear ??= false;
    this._isDispose = false;
    this._x = 0;
    this._y = 0;
    this._endFrame = -1;
  },
  describe: "v:repeat:Boolean;a:x:int:readwrite;a:y:int:readwrite;a:movie:flash.display::MovieClip:readonly;a:endFrame:int:writeonly",
});
