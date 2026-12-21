// Gerado de `com/pickgliss/ui/controls/list/IMutableListModel.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { IListModel } from "./IListModel";

export interface IMutableListModel extends IListModel {
  insertElementAt(param1: any, param2: number): void;
  removeElementAt(param1: number): void;
}
export const IMutableListModel = $interface("com.pickgliss.ui.controls.list.IMutableListModel", [IListModel]);
