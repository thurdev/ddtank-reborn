// Gerado de `game/motions/BaseMotionFunc.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IMotionFunction } from "./IMotionFunction";
import { Point } from "@ddt/flash/geom/Point";

export class BaseMotionFunc {
  declare _initial: Point;
  declare _final: Point;
  declare _result: any;
  declare _lifetime: number;
  declare _isPlaying: boolean;

  constructor(param1: any) {
    $init(this);
    this._lifetime = 0;
    this._initial = new Point(0, 0);
    if (param1.initial) {
      this._initial = param1.initial;
    }
    this._final = new Point(0, 0);
    if (param1.final) {
      this._final = param1.final;
    }
  }

  getVectorByTime(param1: number): any {
    param1 |= 0;
    return null;
  }

  getResult(): any {
    if (!this._isPlaying) {
      return null;
    }
    return null;
  }

}
$class(BaseMotionFunc, "game.motions.BaseMotionFunc", {
  implements: [IMotionFunction],
  fields(this: BaseMotionFunc) {
    this._initial ??= null;
    this._final ??= null;
    this._result ??= null;
    this._lifetime ??= 0;
    this._isPlaying ??= false;
  },
});
