// Gerado de `store/view/fusion/FusionItemCellII.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { StoreCell } from "../../StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ComponentFactory } from "../../../com/pickgliss/ui/ComponentFactory";
import { Point } from "@ddt/flash/geom/Point";
import { ObjectUtils } from "../../../com/pickgliss/utils/ObjectUtils";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DragEffect } from "../../../bagAndInfo/cell/DragEffect";

export class FusionItemCellII extends StoreCell {
  static readonly CONTENTSIZE: number = 77;
  static readonly PICPOS: number = 17;

  constructor(param1: number) {
    param1 |= 0;
    var _loc2_: Sprite = new Sprite();
    var _loc3_: Bitmap = ComponentFactory.Instance.creatBitmap("asset.store.FusionCellBGII");
    _loc2_.addChild(_loc3_);
    super(_loc2_, param1);
    this.setContentSize(FusionItemCellII.CONTENTSIZE, FusionItemCellII.CONTENTSIZE);
    this.PicPos = new Point(FusionItemCellII.PICPOS, FusionItemCellII.PICPOS);
  }

  createChildren(): void {
    super.createChildren();
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this._tbxCount = ComponentFactory.Instance.creat("store.FunsionstoneCountTextI");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
  }

  dragDrop(param1: DragEffect): void {
  }

  dispose(): void {
    super.dispose();
  }

}
$class(FusionItemCellII, "store.view.fusion.FusionItemCellII");
