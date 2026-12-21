// Gerado de `ddt/interfaces/ICellFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { ItemTemplateInfo } from "../data/goods/ItemTemplateInfo";
import type { ICell } from "./ICell";

export interface ICellFactory {
  createBagCell(param1: number, param2?: ItemTemplateInfo, param3?: boolean): ICell;
  createPersonalInfoCell(param1: number, param2?: ItemTemplateInfo, param3?: boolean): ICell;
}
export const ICellFactory = $interface("ddt.interfaces.ICellFactory");
