// Gerado de `totem/view/TotemRightViewIconTxtDragonBoatCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { TextFormat } from "@ddt/flash/text/TextFormat";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { FilterFrameText } from "../../com/pickgliss/ui/text/FilterFrameText";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class TotemRightViewIconTxtDragonBoatCell extends Sprite {
  declare _txt: FilterFrameText;
  declare _iconDiscount: Bitmap;

  constructor() {
    super();
    $init(this);
    this._txt = ComponentFactory.Instance.creatComponentByStylename("totem.rightView.iconCell.txt");
    this._iconDiscount = ComponentFactory.Instance.creatBitmap("totem.rightView.iconDiscount");
    this._iconDiscount.y = -10;
    this.addChild(this._txt);
    this.addChild(this._iconDiscount);
  }

  refresh(param1: number, param2: boolean = false): void {
    param1 |= 0;
    this._txt.text = param1.toString();
    if (param2) {
      this._txt.setTextFormat(new TextFormat(null, null, 16711680));
    }
    this._iconDiscount.x = this._txt.x + this._txt.textWidth + 5;
  }

  dispose(): void {
    ObjectUtils.disposeAllChildren(this);
    this._iconDiscount = null;
    this._txt = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(TotemRightViewIconTxtDragonBoatCell, "totem.view.TotemRightViewIconTxtDragonBoatCell", {
  implements: [Disposeable],
  fields(this: TotemRightViewIconTxtDragonBoatCell) {
    this._txt ??= null;
    this._iconDiscount ??= null;
  },
});
