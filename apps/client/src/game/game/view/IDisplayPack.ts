// Gerado de `game/view/IDisplayPack.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export interface IDisplayPack {
  readonly content: DisplayObject[];
  removeFromParent(): void;
  dispose(): void;
}
export const IDisplayPack = $interface("game.view.IDisplayPack");
