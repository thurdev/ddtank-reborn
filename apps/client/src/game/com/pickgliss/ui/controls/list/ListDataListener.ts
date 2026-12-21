// Gerado de `com/pickgliss/ui/controls/list/ListDataListener.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import type { ListDataEvent } from "./ListDataEvent";

export interface ListDataListener {
  intervalAdded(param1: ListDataEvent): void;
  intervalRemoved(param1: ListDataEvent): void;
  contentsChanged(param1: ListDataEvent): void;
}
export const ListDataListener = $interface("com.pickgliss.ui.controls.list.ListDataListener");
