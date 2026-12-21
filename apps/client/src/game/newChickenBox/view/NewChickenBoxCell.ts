// Gerado de `newChickenBox/view/NewChickenBoxCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../bagAndInfo/cell/BaseCell";
import { Point } from "@ddt/flash/geom/Point";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { ItemTemplateInfo } from "../../ddt/data/goods/ItemTemplateInfo";

export class NewChickenBoxCell extends BaseCell {
  constructor(param1: DisplayObject, param2: ItemTemplateInfo = null, param3: boolean = true, param4: boolean = true) {
    super(param1, param2, param3, param4);
    var _loc5_: Point = new Point(2, 2);
    this.PicPos = _loc5_;
  }

}
$class(NewChickenBoxCell, "newChickenBox.view.NewChickenBoxCell");
