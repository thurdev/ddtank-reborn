// Gerado de `com/pickgliss/ui/controls/list/IDropListTarget.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IDisplayObject } from "../../../../../flash/display/IDisplayObject";

export interface IDropListTarget extends IDisplayObject {
  setCursor(param1: number): void;
  readonly caretIndex: number;
  setValue(param1: any): void;
  getValueLength(): number;
}
export const IDropListTarget = $interface("com.pickgliss.ui.controls.list.IDropListTarget", [IDisplayObject]);
