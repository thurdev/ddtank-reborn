// Gerado de `game/motions/VerticalMoveMotionFunc.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseMotionFunc } from "./BaseMotionFunc";

export class VerticalMoveMotionFunc extends BaseMotionFunc {
  declare speed: number;

  constructor(param1: any) {
    super(param1);
  }

  getVectorByTime(param1: number): any {
    param1 |= 0;
    this._result = new Object();
    this._result.x = this.speed;
    return this._result;
  }

}
$class(VerticalMoveMotionFunc, "game.motions.VerticalMoveMotionFunc", {
  fields(this: VerticalMoveMotionFunc) {
    this.speed ??= 0;
  },
});
