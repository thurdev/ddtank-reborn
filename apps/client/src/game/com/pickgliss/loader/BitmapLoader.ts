// Gerado de `com/pickgliss/loader/BitmapLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class } from "@ddt/flash/as3";
import { DisplayLoader } from "./DisplayLoader";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { BaseLoader } from "./BaseLoader";
import type { BitmapData } from "@ddt/flash/display/BitmapData";
import type { Event } from "@ddt/flash/events/Event";

export class BitmapLoader extends DisplayLoader {
  declare _sourceBitmap: Bitmap;

  static readonly InvalidateBitmapDataID: number = 2015;

  constructor(param1: number, param2: string) {
    param1 |= 0;
    super(param1, param2);
  }

  get content(): any {
    if (this._sourceBitmap == null) {
      return null;
    }
    return this._sourceBitmap;
  }

  get bitmapData(): BitmapData {
    if (this._sourceBitmap) {
      return this._sourceBitmap.bitmapData;
    }
    return null;
  }

  __onContentLoadComplete(param1: Event): void {
    this._sourceBitmap = $as(this._displayLoader.content, Bitmap);
    super.__onContentLoadComplete(param1);
  }

  get type(): number {
    return BaseLoader.BITMAP_LOADER;
  }

}
$class(BitmapLoader, "com.pickgliss.loader.BitmapLoader", {
  fields(this: BitmapLoader) {
    this._sourceBitmap ??= null;
  },
  describe: "a:content:*:readonly;a:bitmapData:flash.display::BitmapData:readonly;a:type:int:readonly",
});
