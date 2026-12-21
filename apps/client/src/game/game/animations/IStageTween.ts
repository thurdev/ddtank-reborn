// Gerado de `game/animations/IStageTween.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { TweenObject } from "./TweenObject";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { Point } from "@ddt/flash/geom/Point";

export interface IStageTween {
  initData(param1: TweenObject): void;
  update(param1: DisplayObject): Point;
}
export const IStageTween = $interface("game.animations.IStageTween");
