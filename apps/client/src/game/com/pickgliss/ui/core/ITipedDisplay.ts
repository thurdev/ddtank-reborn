// Gerado de `com/pickgliss/ui/core/ITipedDisplay.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IDisplayObject } from "../../../../flash/display/IDisplayObject";

export interface ITipedDisplay extends IDisplayObject {
  tipData: any;
  tipDirctions: string;
  tipGapH: number;
  tipGapV: number;
  tipStyle: string;
}
export const ITipedDisplay = $interface("com.pickgliss.ui.core.ITipedDisplay", [IDisplayObject]);
