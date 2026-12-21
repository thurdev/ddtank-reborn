// Gerado de `gemstone/items/FigSoulItem.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { Component } from "../../com/pickgliss/ui/core/Component";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";

export class FigSoulItem extends Component {
  declare _content: Bitmap;
  declare _txt: FilterFrameText;

  constructor(param1: string, param2: string) {
    super();
    this._content = ComponentFactory.Instance.creatBitmap(param1);
    this.addChild(this._content);
    this._txt = ComponentFactory.Instance.creatComponentByStylename("zhanhunName");
    this._txt.text = param2;
    this.addChild(this._txt);
    this.tipStyle = "gemstone.items.GemstoneTip";
    this.tipGapV = 170;
    this.tipDirctions = "0,1,2";
  }

  dispose(): void {
    while (this.numChildren) {
      ObjectUtils.disposeObject(this.getChildAt(0));
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(FigSoulItem, "gemstone.items.FigSoulItem", {
  fields(this: FigSoulItem) {
    this._content ??= null;
    this._txt ??= null;
  },
});
