// Gerado de `game/view/prop/SoulPropCell.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PropCell } from "./PropCell";
import { ToolPropInfo } from "../../../ddt/view/tips/ToolPropInfo";

export class SoulPropCell extends PropCell {
  constructor() {
    super();
    this._tipInfo.valueType = ToolPropInfo.Psychic;
  }

  setPossiton(param1: number, param2: number): void {
    param1 |= 0; param2 |= 0;
    super.setPossiton(param1, param2);
    this.x = this._x;
    this.y = this._y;
  }

}
$class(SoulPropCell, "game.view.prop.SoulPropCell");
