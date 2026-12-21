// Gerado de `wonderfulActivity/views/IRightView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import type { Sprite } from "@ddt/flash/display/Sprite";

export interface IRightView extends Disposeable {
  init(): void;
  content(): Sprite;
  setState(param1: number, param2: number): void;
}
export const IRightView = $interface("wonderfulActivity.views.IRightView", [Disposeable]);
