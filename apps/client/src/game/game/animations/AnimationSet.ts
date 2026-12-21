// Gerado de `game/animations/AnimationSet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { MapView } from "../view/map/MapView";
import type { IAnimate } from "./IAnimate";

export class AnimationSet {
  declare _map: MapView;
  declare _running: boolean;
  declare _current: IAnimate;
  declare _stageWidth: number;
  declare _stageHeight: number;
  declare _minX: number;
  declare _minY: number;

  constructor(param1: MapView, param2: number, param3: number) {
    param2 = +param2; param3 = +param3;
    $init(this);
    this._map = param1;
    this._running = true;
    this._current = null;
    this._stageHeight = param3;
    this._stageWidth = param2;
    this._minX = -this._map.width + param2;
    this._minY = -this._map.height + param3;
  }

  get stageWidth(): number {
    return this._stageWidth;
  }

  get stageHeight(): number {
    return this._stageHeight;
  }

  get map(): MapView {
    return this._map;
  }

  get minX(): number {
    return this._minX;
  }

  get minY(): number {
    return this._minY;
  }

  get current(): IAnimate {
    return this._current;
  }

  addAnimation(param1: IAnimate): void {
    if (this._current) {
      if (this._current.level <= param1.level && this._current.canReplace(param1)) {
        this._current.cancel();
        this._current = param1;
        this._current.prepare(this);
      }
    }
    else {
      this._current = param1;
      this._current.prepare(this);
    }
  }

  pause(): void {
    this._running = false;
  }

  play(): void {
    this._running = true;
  }

  dispose(): void {
    if (this._current) {
      this._current.cancel();
      this._current = null;
    }
    this._map = null;
  }

  clear(): void {
    if (this._current) {
      this._current.cancel();
    }
    this._current = null;
  }

  update(): boolean {
    if (this._running && this._current) {
      if (this._current.canAct()) {
        if (this._current.update(this._map)) {
          return true;
        }
        this._current = null;
      }
      else {
        this._current = null;
      }
    }
    return false;
  }

}
$class(AnimationSet, "game.animations.AnimationSet", {
  fields(this: AnimationSet) {
    this._map ??= null;
    this._running ??= false;
    this._current ??= null;
    this._stageWidth ??= NaN;
    this._stageHeight ??= NaN;
    this._minX ??= NaN;
    this._minY ??= NaN;
  },
  describe: "a:stageWidth:Number:readonly;a:stageHeight:Number:readonly;a:map:game.view.map::MapView:readonly;a:minX:Number:readonly;a:minY:Number:readonly;a:current:game.animations::IAnimate:readonly",
});
