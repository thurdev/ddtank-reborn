// Gerado de `ddt/view/tips/MultipleLineTip.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { OneLineTip } from "./OneLineTip";

export class MultipleLineTip extends OneLineTip {
  constructor() {
    super();
    this._contentTxt.wordWrap = true;
  }

  updateTransform(): void {
    this._bg.width = this._tipWidth;
    this._contentTxt.width = this._bg.width - 16;
    this._bg.height = this._contentTxt.height + 8;
    this._contentTxt.x = this._bg.x + 8;
    this._contentTxt.y = this._bg.y + 4;
  }

}
$class(MultipleLineTip, "ddt.view.tips.MultipleLineTip");
