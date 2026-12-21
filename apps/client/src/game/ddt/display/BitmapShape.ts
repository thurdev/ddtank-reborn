// Gerado de `ddt/display/BitmapShape.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init } from "@ddt/flash/as3";
import { Shape } from "@ddt/flash/display/Shape";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import type { BitmapObject } from "./BitmapObject";
import type { Matrix } from "@ddt/flash/geom/Matrix";
import type { Graphics } from "@ddt/flash/display/Graphics";

export class BitmapShape extends Shape {
  declare _bitmap: BitmapObject;
  declare _matrix: Matrix;
  declare _repeat: boolean;
  declare _smooth: boolean;

  constructor(param1: BitmapObject = null, param2: Matrix = null, param3: boolean = true, param4: boolean = false) {
    super();
    $init(this);
    this._bitmap = param1;
    this._matrix = param2;
    this._repeat = param3;
    this._smooth = param4;
    this.draw();
  }

  set bitmapObject(param1: BitmapObject) {
  }

  get bitmapObject(): BitmapObject {
    return this._bitmap;
  }

  draw(): void {
    var _loc1_: Graphics = null;
    if (this._bitmap) {
      _loc1_ = this.graphics;
      _loc1_.clear();
      _loc1_.beginBitmapFill(this._bitmap, this._matrix, this._repeat, this._smooth);
      _loc1_.drawRect(0, 0, this._bitmap.width, this._bitmap.height);
      _loc1_.endFill();
    }
  }

  dispose(): void {
    if (this.parent) {
      this.parent.removeChild(this);
    }
    if (this._bitmap) {
      this._bitmap.dispose();
    }
  }

}
$class(BitmapShape, "ddt.display.BitmapShape", {
  implements: [Disposeable],
  fields(this: BitmapShape) {
    this._bitmap ??= null;
    this._matrix ??= null;
    this._repeat ??= false;
    this._smooth ??= false;
  },
  describe: "a:bitmapObject:ddt.display::BitmapObject:readwrite",
});
