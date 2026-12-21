// Gerado de `com/pickgliss/ui/controls/cell/IListCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { ICell } from "./ICell";
import type { List } from "../list/List";

export interface IListCell extends ICell {
  setListCellStatus(param1: List, param2: boolean, param3: number): void;
}
export const IListCell = $interface("com.pickgliss.ui.controls.cell.IListCell", [ICell]);
