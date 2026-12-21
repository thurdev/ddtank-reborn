// Gerado de `com/pickgliss/ui/controls/cell/TextButtonListCellAdapter.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TextButton } from "../TextButton";
import { IListCell } from "./IListCell";
import type { List } from "../list/List";

export class TextButtonListCellAdapter extends TextButton {
  constructor() {
    super();
  }

  getCellValue(): any {
    return this._text;
  }

  setCellValue(param1: any): void {
    this.text = param1;
  }

  setListCellStatus(param1: List, param2: boolean, param3: number): void {
    param3 |= 0;
  }

}
$class(TextButtonListCellAdapter, "com.pickgliss.ui.controls.cell.TextButtonListCellAdapter", {
  implements: [IListCell],
});
