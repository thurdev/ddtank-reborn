// Gerado de `ddt/view/caddyII/CaddyCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $is, $m } from "@ddt/flash/as3";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { SellGoodsBtn } from "../../../bagAndInfo/bag/SellGoodsBtn";
import { CellEvent } from "../../events/CellEvent";
import type { ItemTemplateInfo } from "../../data/goods/ItemTemplateInfo";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { DragEffect } from "../../../bagAndInfo/cell/DragEffect";

export class CaddyCell extends BagCell {
  declare _isSellGoods: boolean;

  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: Sprite = null) {
    param1 |= 0;
    super(param1, param2, param3, param4);
    this.tipDirctions = "7,5,2,6,4,1";
    this.addEventListener(MouseEvent.CLICK, $m(this, "__click"));
  }

  dragDrop(param1: DragEffect): void {
    if ($is(param1.data, SellGoodsBtn)) {
      this._isSellGoods = true;
    }
    else {
      this._isSellGoods = false;
    }
  }

  set info(param1: ItemTemplateInfo) {
    super.info = param1;
    if (param1 != null) {
      this.buttonMode = true;
    }
    else {
      this.buttonMode = false;
    }
  }

  __click(param1: MouseEvent): void {
    if (this.info && !this._isSellGoods) {
      this.dispatchEvent(new CellEvent(CellEvent.ITEM_CLICK, this));
    }
    this._isSellGoods = false;
  }

}
$class(CaddyCell, "ddt.view.caddyII.CaddyCell", {
  fields(this: CaddyCell) {
    this._isSellGoods ??= false;
  },
  describe: "a:info:ddt.data.goods::ItemTemplateInfo:writeonly",
});
