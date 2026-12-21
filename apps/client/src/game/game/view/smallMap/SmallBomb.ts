// Gerado de `game/view/smallMap/SmallBomb.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { SmallObject } from "../../../phy/object/SmallObject";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class SmallBomb extends SmallObject {
  declare _movieTime: number;

  constructor() {
    super();
    this._radius = 3;
    this._color = 16750848;
  }

  onFrame(param1: number): void {
    param1 |= 0;
    this._elapsed += param1;
    if (this._elapsed >= this._movieTime * 1000) {
      this._elapsed = 0;
    }
    this.draw();
  }

  draw(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    var _loc2_: number = this._elapsed / (this._movieTime * 1000);
    _loc1_.beginFill(this._color, _loc2_);
    _loc1_.drawCircle(0, 0, this._radius);
    _loc1_.endFill();
  }

}
$class(SmallBomb, "game.view.smallMap.SmallBomb", {
  fields(this: SmallBomb) {
    this._movieTime = 0.8;
  },
});
