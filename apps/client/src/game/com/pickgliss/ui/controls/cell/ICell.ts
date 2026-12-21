// Gerado de `com/pickgliss/ui/controls/cell/ICell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IDisplayObject } from "../../../../../flash/display/IDisplayObject";

export interface ICell extends IDisplayObject {
  getCellValue(): any;
  setCellValue(param1: any): void;
}
export const ICell = $interface("com.pickgliss.ui.controls.cell.ICell", [IDisplayObject]);
