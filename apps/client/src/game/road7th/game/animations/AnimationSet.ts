// Gerado de `road7th/game/animations/AnimationSet.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import type { MapView } from "../view/MapView";
import type { IAnimate } from "./IAnimate";

export class AnimationSet {
  declare _map: MapView;
  declare _running: boolean;
  declare _current: IAnimate;
  declare _stageWidth: number;
  declare _stageHeight: number;
  declare _minX: number;
  declare _minY: number;

  constructor(map: MapView, stageWidth: number, stageHeight: number) {
    stageWidth = +stageWidth; stageHeight = +stageHeight;
    $init(this);
    this._map = map;
    this._running = true;
    this._current = null;
    this._stageHeight = stageHeight;
    this._stageWidth = stageWidth;
    this._minX = -this._map.width + stageWidth;
    this._minY = -this._map.height + stageHeight;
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

  addAnimation(anit: IAnimate): void {
    if (Boolean(this._current)) {
      if (this._current.level <= anit.level && this._current.canReplace(anit)) {
        this._current.cancel();
        this._current = anit;
        this._current.prepare(this);
      }
    }
    else {
      this._current = anit;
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
    if (Boolean(this._current)) {
      this._current.cancel();
      this._current = null;
    }
    this._map = null;
  }

  clear(): void {
    if (Boolean(this._current)) {
      this._current.cancel();
    }
    this._current = null;
  }

  update(): boolean {
    if (this._running && Boolean(this._current)) {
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
$class(AnimationSet, "road7th.game.animations.AnimationSet", {
  fields(this: AnimationSet) {
    this._map ??= null;
    this._running ??= false;
    this._current ??= null;
    this._stageWidth ??= NaN;
    this._stageHeight ??= NaN;
    this._minX ??= NaN;
    this._minY ??= NaN;
  },
  describe: "a:stageWidth:Number:readonly;a:stageHeight:Number:readonly;a:map:road7th.game.view::MapView:readonly;a:minX:Number:readonly;a:minY:Number:readonly;a:current:road7th.game.animations::IAnimate:readonly",
});
