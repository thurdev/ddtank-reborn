// Gerado de `game/animations/TweenObject.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $keys } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";

export class TweenObject {
  [$dynamicKey: string]: any;
  declare speed: number;
  declare duration: number;
  declare _x: number;
  declare _y: number;
  declare _strategy: string;

  constructor(param1: any = null) {
    $init(this);
    var _loc2_: any = undefined;
    for (_loc2_ of $keys(param1)) {
      $dset(this, _loc2_, param1[_loc2_]);
    }
  }

  set x(param1: number) {
    param1 = +param1;
    this._x = param1;
  }

  get x(): number {
    return this._x;
  }

  set y(param1: number) {
    param1 = +param1;
    this._y = param1;
  }

  get y(): number {
    return this._y;
  }

  set target(param1: Point) {
    this._x = param1.x;
    this._y = param1.y;
  }

  get target(): Point {
    return new Point(this._x, this._y);
  }

  set strategy(param1: string) {
    this._strategy = param1;
  }

  get strategy(): string {
    if (this._strategy) {
      return this._strategy;
    }
    return "default";
  }

}
$class(TweenObject, "game.animations.TweenObject", {
  fields(this: TweenObject) {
    this.speed ??= 0;
    this.duration ??= 0;
    this._x ??= NaN;
    this._y ??= NaN;
    this._strategy ??= null;
  },
  dynamic: true,
  describe: "v:speed:uint;v:duration:uint;a:x:Number:readwrite;a:y:Number:readwrite;a:target:flash.geom::Point:readwrite;a:strategy:String:readwrite",
});
