// Gerado de `road7th/game/view/smallMap/SmallBomb.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SmallObject } from "../../../../phy/object/SmallObject";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class SmallBomb extends SmallObject {
  declare _movieTime: number;

  constructor() {
    super();
    this._radius = 3;
    this._color = 16750848;
  }

  onFrame(frameRate: number): void {
    frameRate |= 0;
    this._elapsed += frameRate;
    if (this._elapsed >= this._movieTime * 1000) {
      this._elapsed = 0;
    }
    this.draw();
  }

  draw(): void {
    var pen: Graphics = this.graphics;
    pen.clear();
    var alpha: number = this._elapsed / (this._movieTime * 1000);
    pen.beginFill(this._color, alpha);
    pen.drawCircle(0, 0, this._radius);
    pen.endFill();
  }

}
$class(SmallBomb, "road7th.game.view.smallMap.SmallBomb", {
  fields(this: SmallBomb) {
    this._movieTime = 0.8;
  },
});
