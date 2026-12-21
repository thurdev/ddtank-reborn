// Gerado de `phy/maps/Tile.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, uint } from "@ddt/flash/as3";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Matrix } from "@ddt/flash/geom/Matrix";
import { BlendMode } from "@ddt/flash/display/BlendMode";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { Point } from "@ddt/flash/geom/Point";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class Tile extends Bitmap {
  declare _digable: boolean;

  constructor(param1: BitmapData, param2: boolean) {
    super(param1);
    $init(this);
    this._digable = param2;
  }

  Dig(param1: Point, param2: Bitmap, param3: Bitmap = null): void {
    var _loc5_: BitmapData = null;
    var _loc4_: Matrix = new Matrix(1, 0, 0, 1, param1.x, param1.y);
    if (param2 && this._digable) {
      _loc4_.tx -= param2.width / 2;
      _loc4_.ty -= param2.height / 2;
      this.bitmapData.draw(param2, _loc4_, null, BlendMode.ERASE);
    }
    if (param3 && this._digable) {
      _loc5_ = param3.bitmapData.clone();
      _loc4_.tx = -param1.x + param3.width / 2;
      _loc4_.ty = -param1.y + param3.height / 2;
      _loc5_.draw(this, _loc4_, null, BlendMode.ALPHA);
      _loc4_.tx = param1.x - param3.width / 2;
      _loc4_.ty = param1.y - param3.height / 2;
      this.bitmapData.draw(_loc5_, _loc4_, null, param3.blendMode);
      _loc5_.dispose();
    }
  }

  DigFillRect(param1: Rectangle): void {
    this.bitmapData.fillRect(param1, 0);
  }

  GetAlpha(param1: number, param2: number): number {
    param1 |= 0; param2 |= 0;
    return uint(this.bitmapData.getPixel32(param1, param2) >> 24 & 255);
  }

  dispose(): void {
    this.bitmapData.dispose();
  }

}
$class(Tile, "phy.maps.Tile", {
  fields(this: Tile) {
    this._digable ??= false;
  },
});
