// Gerado de `game/animations/DirectionMovingAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAnimate } from "./BaseAnimate";
import { AnimationLevel } from "./AnimationLevel";
import type { MapView } from "../view/map/MapView";

export class DirectionMovingAnimation extends BaseAnimate {
  declare _dir: string;

  static readonly UP: string = "up";
  static readonly DOWN: string = "down";
  static readonly LEFT: string = "left";
  static readonly RIGHT: string = "right";

  constructor(param1: string) {
    super();
    this._dir = param1;
    this._level = AnimationLevel.MIDDLE;
  }

  cancel(): void {
    this._finished = true;
  }

  update(param1: MapView): boolean {
    switch (this._dir) {
      case DirectionMovingAnimation.RIGHT:
        param1.x -= 18;
        break;
      case DirectionMovingAnimation.LEFT:
        param1.x += 18;
        break;
      case DirectionMovingAnimation.UP:
        param1.y += 18;
        break;
      case DirectionMovingAnimation.DOWN:
        param1.y -= 18;
        break;
      default:
        return false;
    }
    return true;
  }

}
$class(DirectionMovingAnimation, "game.animations.DirectionMovingAnimation", {
  fields(this: DirectionMovingAnimation) {
    this._dir ??= null;
  },
});
