// Gerado de `road7th/game/animations/DirectionMovingAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseAnimate } from "./BaseAnimate";
import { AnimationLevel } from "./AnimationLevel";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class DirectionMovingAnimation extends BaseAnimate {
  declare _dir: string;

  static readonly UP: string = "up";
  static readonly DOWN: string = "down";
  static readonly LEFT: string = "left";
  static readonly RIGHT: string = "right";

  constructor(dir: string) {
    super();
    this._dir = dir;
    this._level = AnimationLevel.MIDDLE;
  }

  cancel(): void {
    this._finished = true;
  }

  update(movie: DisplayObject): boolean {
    switch (this._dir) {
      case DirectionMovingAnimation.RIGHT:
        movie.x -= 18;
        break;
      case DirectionMovingAnimation.LEFT:
        movie.x += 18;
        break;
      case DirectionMovingAnimation.UP:
        movie.y += 18;
        break;
      case DirectionMovingAnimation.DOWN:
        movie.y -= 18;
        break;
      default:
        return false;
    }
    return true;
  }

}
$class(DirectionMovingAnimation, "road7th.game.animations.DirectionMovingAnimation", {
  fields(this: DirectionMovingAnimation) {
    this._dir ??= null;
  },
});
