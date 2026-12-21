// Gerado de `com/pickgliss/ui/controls/cell/SimpleListCellFactory.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { IListCellFactory } from "./IListCellFactory";
import { StringUtils } from "../../../utils/StringUtils";
import { ComponentFactory } from "../../ComponentFactory";
import type { IListCell } from "./IListCell";

export class SimpleListCellFactory {
  declare _ViewWidthNoCount: number;
  declare _allCellHasSameHeight: boolean;
  declare _cellHeight: number;
  declare _cellStyle: string;
  declare _shareCells: boolean;

  constructor(param1: string, param2: number, param3: number = -1, param4: string = "true", param5: string = "true") {
    param2 |= 0; param3 |= 0;
    $init(this);
    this._cellStyle = param1;
    this._allCellHasSameHeight = StringUtils.converBoolean(param4);
    this._shareCells = StringUtils.converBoolean(param5);
    this._cellHeight = param2;
    this._ViewWidthNoCount = param3;
  }

  createNewCell(): IListCell {
    return ComponentFactory.Instance.creat(this._cellStyle);
  }

  getCellHeight(): number {
    return this._cellHeight;
  }

  getViewWidthNoCount(): number {
    return this._ViewWidthNoCount;
  }

  isAllCellHasSameHeight(): boolean {
    return this._allCellHasSameHeight;
  }

  isShareCells(): boolean {
    return this._shareCells;
  }

}
$class(SimpleListCellFactory, "com.pickgliss.ui.controls.cell.SimpleListCellFactory", {
  implements: [IListCellFactory],
  fields(this: SimpleListCellFactory) {
    this._ViewWidthNoCount ??= 0;
    this._allCellHasSameHeight ??= false;
    this._cellHeight ??= 0;
    this._cellStyle ??= null;
    this._shareCells ??= false;
  },
});
