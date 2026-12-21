// Gerado de `store/forge/wishBead/WishBeadEquipListCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BagCell } from "../../../bagAndInfo/cell/BagCell";
import type { ItemTemplateInfo } from "../../../ddt/data/goods/ItemTemplateInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class WishBeadEquipListCell extends BagCell {
  constructor(param1: number, param2: ItemTemplateInfo = null, param3: boolean = true, param4: DisplayObject = null, param5: boolean = true) {
    param1 |= 0;
    super(param1, param2, param3, param4, param5);
    this._isShowIsUsedBitmap = true;
  }

}
$class(WishBeadEquipListCell, "store.forge.wishBead.WishBeadEquipListCell");
