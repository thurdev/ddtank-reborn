// Gerado de `game/animations/IStageAnimateStrategy.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { Point } from "@ddt/flash/geom/Point";

export interface IStageAnimateStrategy {
  readonly currentOffset: Point;
  readonly life: number;
}
export const IStageAnimateStrategy = $interface("game.animations.IStageAnimateStrategy");
