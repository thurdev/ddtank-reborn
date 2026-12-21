// Gerado de `com/pickgliss/ui/controls/cell/IListCellFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { IListCell } from "./IListCell";

export interface IListCellFactory {
  createNewCell(): IListCell;
  getCellHeight(): number;
  getViewWidthNoCount(): number;
  isAllCellHasSameHeight(): boolean;
  isShareCells(): boolean;
}
export const IListCellFactory = $interface("com.pickgliss.ui.controls.cell.IListCellFactory");
