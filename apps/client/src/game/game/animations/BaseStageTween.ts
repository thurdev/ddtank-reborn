// Gerado de `game/animations/BaseStageTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $init } from "@ddt/flash/as3";
import { IStageTween } from "./IStageTween";
import type { Point } from "@ddt/flash/geom/Point";
import type { TweenObject } from "./TweenObject";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class BaseStageTween {
  declare _target: Point;
  declare _prepared: boolean;
  declare _isFinished: boolean;

  constructor(param1: TweenObject = null) {
    $init(this);
    this._isFinished = false;
    if (param1) {
      this.initData(param1);
    }
  }

  get type(): string {
    return "BaseStageTween";
  }

  initData(param1: TweenObject): void {
    if (!param1) {
      return;
    }
    this.copyPropertyFromData(param1);
    this._prepared = true;
  }

  update(param1: DisplayObject): Point {
    return null;
  }

  set target(param1: Point) {
    this._target = param1;
    this._prepared = true;
  }

  get target(): Point {
    return this._target;
  }

  copyPropertyFromData(param1: TweenObject): void {
    var _loc2_: string = null;
    for (_loc2_ of $each(this.propertysNeed)) {
      if (param1[_loc2_]) {
        $dset(this, _loc2_, param1[_loc2_]);
      }
    }
  }

  get propertysNeed(): any[] {
    return ["target"];
  }

  get isFinished(): boolean {
    return this._isFinished;
  }

}
$class(BaseStageTween, "game.animations.BaseStageTween", {
  implements: [IStageTween],
  fields(this: BaseStageTween) {
    this._target ??= null;
    this._prepared = false;
    this._isFinished ??= false;
  },
  describe: "a:type:String:readonly;a:target:flash.geom::Point:readwrite;a:isFinished:Boolean:readonly",
});
