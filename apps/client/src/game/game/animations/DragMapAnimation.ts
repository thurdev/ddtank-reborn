// Gerado de `game/animations/DragMapAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseSetCenterAnimation } from "./BaseSetCenterAnimation";
import { AnimationLevel } from "./AnimationLevel";

export class DragMapAnimation extends BaseSetCenterAnimation {
  constructor(param1: number, param2: number, param3: boolean = false, param4: number = 100) {
    param1 = +param1; param2 = +param2; param4 |= 0;
    super(param1, param2, param4, param3, AnimationLevel.HIGHT);
  }

  canAct(): boolean {
    return !this._finished;
  }

}
$class(DragMapAnimation, "game.animations.DragMapAnimation");
