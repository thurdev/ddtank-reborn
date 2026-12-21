// Gerado de `store/IStoreViewBG.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $interface } from "@ddt/flash/as3";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import type { BagCell } from "../bagAndInfo/cell/BagCell";
import type { Dictionary } from "@ddt/flash/utils/Dictionary";

export interface IStoreViewBG extends Disposeable {
  dragDrop(param1: BagCell): void;
  refreshData(param1: Dictionary): void;
  updateData(): void;
  hide(): void;
  show(): void;
}
export const IStoreViewBG = $interface("store.IStoreViewBG", [Disposeable]);
