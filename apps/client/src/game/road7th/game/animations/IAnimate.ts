// Gerado de `road7th/game/animations/IAnimate.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { AnimationSet } from "./AnimationSet";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export interface IAnimate {
  readonly level: number;
  prepare(param1: AnimationSet): void;
  canAct(): boolean;
  update(param1: DisplayObject): boolean;
  canReplace(param1: IAnimate): boolean;
  cancel(): void;
  readonly finish: boolean;
}
export const IAnimate = $interface("road7th.game.animations.IAnimate");
