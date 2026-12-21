// Gerado de `road7th/game/view/prompt/PromptBaseView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Event } from "@ddt/flash/events/Event";
import type { Point } from "@ddt/flash/geom/Point";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class PromptBaseView extends EventDispatcher {
  declare _point: Point;
  declare _completeFun: Function;
  declare _id: number;
  declare _isAutoDispose: boolean;
  declare _view: DisplayObject;

  constructor() {
    super();
    $init(this);
  }

  _viewIsOver(e: Event): void {
    if (this._completeFun != null) {
      this._completeFun();
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

  get point(): Point {
    return this._point;
  }

  set point(value: Point) {
    if (this._point == value) {
      return;
    }
    this._point = value;
  }

  get completeFun(): Function {
    return this._completeFun;
  }

  set completeFun(value: Function) {
    if (this._completeFun == value) {
      return;
    }
    this._completeFun = value;
  }

  get id(): number {
    return this._id;
  }

  set id(value: number) {
    value |= 0;
    if (this._id == value) {
      return;
    }
    this._id = value;
  }

  get isAutoDispose(): boolean {
    return this._isAutoDispose;
  }

  set isAutoDispose(value: boolean) {
    if (this._isAutoDispose == value) {
      return;
    }
    this._isAutoDispose = value;
  }

  get view(): DisplayObject {
    return this._view;
  }

  set view(value: DisplayObject) {
    if (this._view == value) {
      return;
    }
    this._view = value;
    if (Boolean(this._point)) {
      this._view.x = this._point.x;
      this._view.y = this._point.y;
    }
    this._view.addEventListener(Event.COMPLETE, $m(this, "_viewIsOver"));
  }

  dispose(): void {
    if (Boolean(this._view) && Boolean(this._view["dispose"])) {
      this._view["dispose"]();
    }
    if (Boolean(this._view.parent)) {
      this._view.parent.removeChild(this._view);
    }
    this._point = null;
    this._view = null;
    this._completeFun = null;
  }

}
$class(PromptBaseView, "road7th.game.view.prompt.PromptBaseView", {
  fields(this: PromptBaseView) {
    this._point ??= null;
    this._completeFun ??= null;
    this._id ??= 0;
    this._isAutoDispose ??= false;
    this._view ??= null;
  },
  describe: "a:point:flash.geom::Point:readwrite;a:completeFun:Function:readwrite;a:id:int:readwrite;a:isAutoDispose:Boolean:readwrite;a:view:flash.display::DisplayObject:readwrite",
});
