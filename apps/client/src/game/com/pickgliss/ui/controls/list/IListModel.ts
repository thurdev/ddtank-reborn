// Gerado de `com/pickgliss/ui/controls/list/IListModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { ListDataListener } from "./ListDataListener";

export interface IListModel {
  addListDataListener(param1: ListDataListener): void;
  getElementAt(param1: number): any;
  getSize(): number;
  removeListDataListener(param1: ListDataListener): void;
  indexOf(param1: any): number;
  getCellPosFromIndex(param1: number): number;
  getAllCellHeight(): number;
  getStartIndexByPosY(param1: number): number;
}
export const IListModel = $interface("com.pickgliss.ui.controls.list.IListModel");
