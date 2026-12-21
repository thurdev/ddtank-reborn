// Gerado de `equipretrieve/view/RetrieveResultCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $pre } from "@ddt/flash/as3";
import { StoreCell } from "../../store/StoreCell";
import { Sprite } from "@ddt/flash/display/Sprite";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { DragEffect } from "../../bagAndInfo/cell/DragEffect";

export class RetrieveResultCell extends StoreCell {
  declare bg: Sprite;
  declare bgBit: Bitmap;

  static readonly SHINE_XY: number = 5;
  static readonly SHINE_SIZE: number = 76;

  constructor(param1: number) {
    param1 |= 0;
    var $pre_bg: Sprite = null;
    $pre_bg = new Sprite();
    super(...$pre(new.target, { "bg": $pre_bg }, [$pre_bg, param1]) as [any, any]);
    this.bg.addChild(this.bgBit);
  }

  startShine(): void {
    this._shiner.x = RetrieveResultCell.SHINE_XY;
    this._shiner.y = RetrieveResultCell.SHINE_XY;
    this._shiner.width = this._shiner.height = RetrieveResultCell.SHINE_SIZE;
    super.startShine();
  }

  createChildren(): void {
    super.createChildren();
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this._tbxCount = ComponentFactory.Instance.creat("equipretrieve.goodsCountTextII");
    this._tbxCount.mouseEnabled = false;
    this.addChild(this._tbxCount);
  }

  dragDrop(param1: DragEffect): void {
  }

  dispose(): void {
    super.dispose();
    if (this.bgBit) {
      ObjectUtils.disposeObject(this.bgBit);
    }
    if (this.bg) {
      ObjectUtils.disposeObject(this.bg);
    }
    if (this._tbxCount) {
      ObjectUtils.disposeObject(this._tbxCount);
    }
    this.bgBit = null;
    this.bg = null;
    this._tbxCount = null;
  }

}
$class(RetrieveResultCell, "equipretrieve.view.RetrieveResultCell", {
  fields(this: RetrieveResultCell) {
    this.bg ??= null;
    this.bgBit ??= null;
    this.bgBit = ComponentFactory.Instance.creatBitmap("equipretrieve.trieveCell1");
  },
});
