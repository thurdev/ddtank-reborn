// Gerado de `phy/bombs/BaseBomb.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class } from "@ddt/flash/as3";
import { PhysicalObj } from "../object/PhysicalObj";
import { Rectangle } from "@ddt/flash/geom/Rectangle";
import type { Sprite } from "@ddt/flash/display/Sprite";
import type { Bitmap } from "@ddt/flash/display/Bitmap";

export class BaseBomb extends PhysicalObj {
  declare _movie: Sprite;
  declare _shape: Bitmap;
  declare _border: Bitmap;

  constructor(param1: number, param2: number = 10, param3: number = 100, param4: number = 1, param5: number = 1) {
    param1 |= 0; param2 = +param2; param3 = +param3; param4 = +param4; param5 = +param5;
    super(param1, 1, param2, param3, param4, param5);
    this._testRect = new Rectangle(-3, -3, 6, 6);
  }

  setMovie(param1: Sprite, param2: Bitmap, param3: Bitmap): void {
    this._movie = param1;
    if (this._movie) {
      this._movie.x = 0;
      this._movie.y = 0;
      this.addChild(this._movie);
    }
    this._shape = param2;
    this._border = param3;
  }

  update(param1: number): void {
    param1 = +param1;
    super.update(param1);
  }

  get bombRectang(): Rectangle {
    if (this._map && this._shape) {
      return this._shape.getRect(this._map);
    }
    return new Rectangle(this.x - 200, this.y - 200, 400, 400);
  }

  collideGround(): void {
    this.bomb();
  }

  bomb(): void {
    this.DigMap();
    this.die();
  }

  bombAtOnce(): void {
  }

  DigMap(): void {
    if (this._shape && this._shape.width > 0 && this._shape.height > 0) {
      this._map.Dig(this.pos, this._shape, this._border);
    }
  }

  die(): void {
    super.die();
    if (this._map) {
      this._map.removePhysical(this);
    }
  }

  dispose(): void {
    super.dispose();
    if (this._movie && this._movie.parent) {
      this._movie.parent.removeChild(this._movie);
    }
    this._shape = null;
    this._border = null;
  }

}
$class(BaseBomb, "phy.bombs.BaseBomb", {
  fields(this: BaseBomb) {
    this._movie ??= null;
    this._shape ??= null;
    this._border ??= null;
  },
  describe: "a:bombRectang:flash.geom::Rectangle:readonly",
});
