// Gerado de `auctionHouse/view/AuctionDimCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { IDropListCell } from "../../com/pickgliss/ui/controls/cell/IDropListCell";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { ScaleFrameImage } from "../../com/pickgliss/ui/image/ScaleFrameImage";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class AuctionDimCell extends Component {
  declare _bg: ScaleFrameImage;
  declare _textField: FilterFrameText;
  declare _selected: boolean;
  declare _name: string;

  constructor() {
    super();
  }

  set NickName(param1: string) {
    this._name = param1;
  }

  get NickName(): string {
    return this._name;
  }

  init(): void {
    super.init();
    this._bg = ComponentFactory.Instance.creatComponentByStylename("droplist.CellBg");
    this._textField = ComponentFactory.Instance.creatComponentByStylename("droplist.CellText");
    this._bg.setFrame(1);
    this.width = this._bg.width;
    this.height = this._bg.height;
    this.addChild(this._bg);
    this.addChild(this._textField);
  }

  addChildren(): void {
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
    return "";
  }

  setCellValue(param1: any): void {
    if (param1) {
      this._textField.text = param1;
    }
  }

  dispose(): void {
    super.dispose();
    if (this._bg) {
      ObjectUtils.disposeObject(this._bg);
    }
    if (this._textField) {
      ObjectUtils.disposeObject(this._textField);
    }
    this._bg = null;
    this._textField = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(AuctionDimCell, "auctionHouse.view.AuctionDimCell", {
  implements: [IDropListCell],
  fields(this: AuctionDimCell) {
    this._bg ??= null;
    this._textField ??= null;
    this._selected ??= false;
    this._name ??= null;
  },
  describe: "a:NickName:String:readwrite;a:selected:Boolean:readwrite",
});
