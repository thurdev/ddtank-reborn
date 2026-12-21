// Gerado de `road7th/game/animations/DragMapAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseSetCenterAnimation } from "./BaseSetCenterAnimation";
import { AnimationLevel } from "./AnimationLevel";

export class DragMapAnimation extends BaseSetCenterAnimation {
  constructor(cx: number, cy: number, directed: boolean = false, life: number = 100) {
    cx = +cx; cy = +cy; life |= 0;
    super(cx, cy, life, directed, AnimationLevel.HIGHT);
  }

}
$class(DragMapAnimation, "road7th.game.animations.DragMapAnimation");
