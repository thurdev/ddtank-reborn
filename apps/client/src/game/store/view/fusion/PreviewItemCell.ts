// Gerado de `store/view/fusion/PreviewItemCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { LinkedBagCell } from "../../../bagAndInfo/cell/LinkedBagCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DragEffect } from "../../../bagAndInfo/cell/DragEffect";

export class PreviewItemCell extends LinkedBagCell {
  constructor() {
    var _loc1_: Sprite = new Sprite();
    var _loc2_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.FusionCellBG");
    _loc1_.addChild(_loc2_);
    super(_loc1_);
    if (this._cellMouseOverBg) {
      ObjectUtils.disposeObject(this._cellMouseOverBg);
    }
    this._cellMouseOverBg = null;
  }

  dragDrop(param1: DragEffect): void {
  }

}
$class(PreviewItemCell, "store.view.fusion.PreviewItemCell");
