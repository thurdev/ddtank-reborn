// Gerado de `ddt/display/BitmapSprite.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import type { BitmapObject } from "./BitmapObject";
import type { Matrix } from "@ddt/flash/geom/Matrix";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class BitmapSprite extends Sprite {
  declare _bitmap: BitmapObject;
  declare _matrix: Matrix;
  declare _repeat: boolean;
  declare _smooth: boolean;
  declare _w: number;
  declare _h: number;

  constructor(param1: BitmapObject = null, param2: Matrix = null, param3: boolean = true, param4: boolean = false) {
    super();
    $init(this);
    this._bitmap = param1;
    this._matrix = param2;
    this._repeat = param3;
    this._smooth = param4;
    this.configUI();
  }

  set bitmapObject(param1: BitmapObject) {
    var _loc2_: BitmapObject = this._bitmap;
    this._bitmap = param1;
    this.drawBitmap();
    if (_loc2_) {
      _loc2_.dispose();
    }
  }

  get bitmapObject(): BitmapObject {
    return this._bitmap;
  }

  drawBitmap(): void {
    var _loc1_: Graphics = null;
    if (this._bitmap) {
      _loc1_ = this.graphics;
      _loc1_.clear();
      _loc1_.beginBitmapFill(this._bitmap, this._matrix, this._repeat, this._smooth);
      _loc1_.drawRect(0, 0, this._bitmap.width, this._bitmap.height);
      _loc1_.endFill();
    }
  }

  configUI(): void {
    this.drawBitmap();
  }

  dispose(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._bitmap) {
      this._bitmap.dispose();
      this._bitmap = null;
    }
  }

}
$class(BitmapSprite, "ddt.display.BitmapSprite", {
  implements: [Disposeable],
  fields(this: BitmapSprite) {
    this._bitmap ??= null;
    this._matrix ??= null;
    this._repeat ??= false;
    this._smooth ??= false;
    this._w ??= 0;
    this._h ??= 0;
  },
  describe: "a:bitmapObject:ddt.display::BitmapObject:readwrite",
});
