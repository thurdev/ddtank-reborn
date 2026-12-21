// Gerado de `com/pickgliss/ui/controls/cell/SimpleDropListCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../../core/Component";
import { IDropListCell } from "./IDropListCell";
import { ComponentFactory } from "../../ComponentFactory";
import type { FilterFrameText } from "../../text/FilterFrameText";
import type { ScaleFrameImage } from "../../image/ScaleFrameImage";

export class SimpleDropListCell extends Component {
  declare _data: string;
  declare _textField: FilterFrameText;
  declare _selected: boolean;
  declare _bg: ScaleFrameImage;

  constructor() {
    super();
  }

  init(): void {
    super.init();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("droplist.CellBg");
    this._textField = ComponentFactory.Instance.creatComponentByStylename("droplist.CellText");
    this._bg.setFrame(1);
    this.width = this._bg.width;
    this.height = this._bg.height;
  }

  addChildren(): void {
    super.addChildren();
    if (this._bg) {
      this.addChild(this._bg);
    }
    if (this._textField) {
      this.addChild(this._textField);
    }
  }

  get selected(): boolean {
    return this._selected;
  }

  set selected(param1: boolean) {
    this._selected = param1;
    if (this._selected) {
      this._bg.setFrame(2);
    }
    else {
      this._bg.setFrame(1);
    }
  }

  getCellValue(): any {
    if (this._data) {
      return this._data;
    }
    return "";
  }

  setCellValue(param1: any): void {
    if (param1) {
      this._data = String(param1);
      this._textField.text = this._data;
    }
  }

}
$class(SimpleDropListCell, "com.pickgliss.ui.controls.cell.SimpleDropListCell", {
  implements: [IDropListCell],
  fields(this: SimpleDropListCell) {
    this._data ??= null;
    this._textField ??= null;
    this._selected ??= false;
    this._bg ??= null;
  },
  describe: "a:selected:Boolean:readwrite",
});
