// Gerado de `ddt/view/caddyII/bead/BeadCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { BaseCell } from "../../../../bagAndInfo/cell/BaseCell";
import { ComponentFactory } from "../../../../com/pickgliss/ui/ComponentFactory";
import { Shape } from "@ddt/flash/display/Shape";
import type { Point } from "@ddt/flash/geom/Point";
import type { Sprite } from "@ddt/flash/display/Sprite";

export class BeadCell extends BaseCell {
  constructor() {
    var _loc1_: Point = ComponentFactory.Instance.creatCustomObject("bead.beadCellSize");
    var _loc2_: Shape = new Shape();
    _loc2_.graphics.beginFill(0, 1);
    _loc2_.graphics.drawRoundRect(0, 0, _loc1_.x, _loc1_.y, 12);
    _loc2_.graphics.endFill();
    super(_loc2_, null, false, false);
  }

  updateSize(param1: Sprite): void {
    if (param1) {
      param1.width = this._contentWidth;
      param1.height = this._contentHeight;
      if (this._picPos != null) {
        param1.x = this._picPos.x;
      }
      else {
        param1.x = Math.abs(param1.width - this._contentWidth) / 2;
      }
      if (this._picPos != null) {
        param1.y = this._picPos.y;
      }
      else {
        param1.y = Math.abs(param1.height - this._contentHeight) / 2;
      }
    }
  }

}
$class(BeadCell, "ddt.view.caddyII.bead.BeadCell");
