// Gerado de `ddt/display/BitmapLoaderProxy.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { Event } from "@ddt/flash/events/Event";
import type { BitmapLoader } from "../../com/pickgliss/loader/BitmapLoader";
import type { Bitmap } from "@ddt/flash/display/Bitmap";
import type { Rectangle } from "@ddt/flash/geom/Rectangle";

export class BitmapLoaderProxy extends Sprite {
  declare _loader: BitmapLoader;
  declare _bitmap: Bitmap;
  declare _size: Rectangle;
  declare _isSmoothing: boolean;

  static readonly LOADING_FINISH: string = "loadingFinish";

  constructor(param1: string, param2: Rectangle = null, param3: boolean = false) {
    super();
    $init(this);
    this._size = param2;
    this._isSmoothing = param3;
    this._loader = LoaderManager.Instance.creatLoader(param1, BaseLoader.BITMAP_LOADER);
    this._loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "onComplete"));
    LoaderManager.Instance.startLoad(this._loader);
  }

  onComplete(param1: LoaderEvent): void {
    if (this._loader.isSuccess) {
      this._bitmap = this._loader.content;
      if (this._size) {
        this._bitmap.x = this._size.x;
        this._bitmap.y = this._size.y;
        this._bitmap.width = this._size.width;
        this._bitmap.height = this._size.height;
      }
      this.addChild(this._bitmap);
      this._bitmap.smoothing = this._isSmoothing;
      this.dispatchEvent(new Event(BitmapLoaderProxy.LOADING_FINISH));
    }
  }

  dispose(): void {
    this._loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "onComplete"));
    this._loader = null;
    if (this._bitmap) {
      this.removeChild(this._bitmap);
      this._bitmap.bitmapData.dispose();
      this._bitmap = null;
    }
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

}
$class(BitmapLoaderProxy, "ddt.display.BitmapLoaderProxy", {
  implements: [Disposeable],
  fields(this: BitmapLoaderProxy) {
    this._loader ??= null;
    this._bitmap ??= null;
    this._size ??= null;
    this._isSmoothing ??= false;
  },
});
