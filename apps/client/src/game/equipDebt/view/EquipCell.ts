// Gerado de `equipDebt/view/EquipCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { Shape } from "@ddt/flash/display/Shape";

export class EquipCell extends BaseCell {
  constructor() {
    var _loc1_: Shape = new Shape();
    _loc1_.graphics.beginFill(16777215, 0);
    _loc1_.graphics.drawRect(0, 0, 50, 50);
    _loc1_.graphics.endFill();
    super(_loc1_);
  }

}
$class(EquipCell, "equipDebt.view.EquipCell");
