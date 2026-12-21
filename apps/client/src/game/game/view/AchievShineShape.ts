// Gerado de `game/view/AchievShineShape.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Shape } from "@ddt/flash/display/Shape";
import { GradientType } from "@ddt/flash/display/GradientType";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class AchievShineShape extends Shape {
  declare _color: number;
  declare _radius: number;
  declare _alphas: any[];
  declare _ratios: any[];

  constructor() {
    super();
    $init(this);
  }

  setColor(param1: number): void {
    param1 |= 0;
    this._color = param1;
    this.draw();
  }

  draw(): void {
    var _loc1_: Graphics = this.graphics;
    _loc1_.clear();
    _loc1_.beginGradientFill(GradientType.RADIAL, [this._color, this._color], this._alphas, this._ratios);
    _loc1_.drawCircle(0, 0, this._radius);
    _loc1_.endFill();
  }

  set radius(param1: number) {
    param1 |= 0;
    this._radius = param1;
    this.draw();
  }

  set alphas(param1: string) {
    this._alphas = param1.split(",");
    this.draw();
  }

  set ratios(param1: string) {
    this._ratios = param1.split(",");
    this.draw();
  }

}
$class(AchievShineShape, "game.view.AchievShineShape", {
  fields(this: AchievShineShape) {
    this._color = 0;
    this._radius ??= 0;
    this._alphas ??= null;
    this._ratios ??= null;
  },
  describe: "a:radius:int:writeonly;a:alphas:String:writeonly;a:ratios:String:writeonly",
});
