// Gerado de `com/pickgliss/geom/OuterRectPos.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Point } from "@ddt/flash/geom/Point";
import { LockDirectionTypes } from "./LockDirectionTypes";

export class OuterRectPos {
  declare _posX: number;
  declare _posY: number;
  declare _lockDirection: number;

  constructor(param1: number, param2: number, param3: number) {
    param1 |= 0; param2 |= 0; param3 |= 0;
    $init(this);
    this._posX = param1;
    this._posY = param2;
    this._lockDirection = param3;
  }

  getPos(param1: number, param2: number, param3: number, param4: number): Point {
    param1 |= 0; param2 |= 0; param3 |= 0; param4 |= 0;
    var _loc5_: Point = new Point();
    if (this._lockDirection == LockDirectionTypes.LOCK_T) {
      _loc5_.x = (param3 - param1) / 2 + this._posX;
      _loc5_.y = this._posY;
    }
    else if (this._lockDirection == LockDirectionTypes.LOCK_TL) {
      _loc5_.x = this._posX;
      _loc5_.y = this._posY;
    }
    else if (this._lockDirection == LockDirectionTypes.LOCK_TR) {}
    return _loc5_;
  }

}
$class(OuterRectPos, "com.pickgliss.geom.OuterRectPos", {
  fields(this: OuterRectPos) {
    this._posX ??= 0;
    this._posY ??= 0;
    this._lockDirection ??= 0;
  },
});
