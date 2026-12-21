// Gerado de `road7th/game/view/living/HealthBar.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Shape } from "@ddt/flash/display/Shape";
import { Disposeable } from "../../../../com/pickgliss/ui/core/Disposeable";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class HealthBar extends Shape {
  declare _color: number;

  constructor(color: number) {
    color |= 0;
    super();
    $init(this);
    this._color = color;
    this.drawBackground();
  }

  drawBackground(): void {
    var pen: Graphics = this.graphics;
    pen.clear();
    pen.beginFill(this._color);
    pen.lineStyle(1, 16777215);
    pen.drawRect(1, 1, 40, 6);
    pen.endFill();
  }

  drawByNum(num: number): void {
    num = +num;
    this.graphics.clear();
    var pen: Graphics = this.graphics;
    pen.clear();
    pen.beginFill(this._color);
    pen.drawRect(1, 1, 40 * num, 6);
    pen.endFill();
    pen.beginFill(16777215);
    pen.drawRect(40 * num + 1, 1, 40 * (1 - num), 6);
    pen.endFill();
    pen.lineStyle(1, 16777215);
    pen.drawRect(1, 1, 40, 6);
    pen.endFill();
  }

  dispose(): void {
  }

}
$class(HealthBar, "road7th.game.view.living.HealthBar", {
  implements: [Disposeable],
  fields(this: HealthBar) {
    this._color ??= 0;
  },
});
