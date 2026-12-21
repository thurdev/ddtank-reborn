// Gerado de `game/motions/ExplosionMotionFunc.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseMotionFunc } from "./BaseMotionFunc";

export class ExplosionMotionFunc extends BaseMotionFunc {
  static D: number = 10;

  constructor(param1: any) {
    super(param1);
  }

  getVectorByTime(param1: number): any {
    param1 |= 0;
    switch (param1 % 4) {
      case 0:
        this._result.x = -ExplosionMotionFunc.D;
        this._result.y = -ExplosionMotionFunc.D;
        break;
      case 1:
        this._result.x = ExplosionMotionFunc.D;
        this._result.y = ExplosionMotionFunc.D;
        break;
      case 2:
        this._result.x = -ExplosionMotionFunc.D;
        this._result.y = ExplosionMotionFunc.D;
        break;
      case 3:
        this._result.x = ExplosionMotionFunc.D;
        this._result.y = -ExplosionMotionFunc.D;
    }
    return this._result;
  }

}
$class(ExplosionMotionFunc, "game.motions.ExplosionMotionFunc");
