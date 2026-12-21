// Gerado de `bagAndInfo/bag/RichesButton.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { TransformableComponent } from "../../com/pickgliss/ui/core/TransformableComponent";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class RichesButton extends TransformableComponent {
  constructor() {
    super();
  }

  draw(): void {
    this.drawBackground();
    super.draw();
  }

  drawBackground(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.beginFill(16777215, 0);
    _loc1_.drawRect(0, 0, this._width <= 0 ? Number(Number(1)) : Number(Number(this._width)), this._height <= 0 ? Number(Number(1)) : Number(Number(this._height)));
    _loc1_.endFill();
  }

}
$class(RichesButton, "bagAndInfo.bag.RichesButton");
