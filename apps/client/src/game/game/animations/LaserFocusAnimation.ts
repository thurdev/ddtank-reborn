// Gerado de `game/animations/LaserFocusAnimation.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PhysicalObjFocusAnimation } from "./PhysicalObjFocusAnimation";
import type { PhysicalObj } from "../../phy/object/PhysicalObj";

export class LaserFocusAnimation extends PhysicalObjFocusAnimation {
  constructor(param1: PhysicalObj, param2: number = 100, param3: number = 0) {
    param2 |= 0; param3 |= 0;
    super(param1, param2, param3);
  }

}
$class(LaserFocusAnimation, "game.animations.LaserFocusAnimation");
