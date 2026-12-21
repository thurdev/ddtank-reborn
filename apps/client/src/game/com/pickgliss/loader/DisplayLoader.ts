// Gerado de `com/pickgliss/loader/DisplayLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $m } from "@ddt/flash/as3";
import { BaseLoader } from "./BaseLoader";
import { Loader } from "@ddt/flash/display/Loader";
import { Event } from "@ddt/flash/events/Event";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { LoaderSavingManager } from "./LoaderSavingManager";
import { URLLoaderDataFormat } from "@ddt/flash/net/URLLoaderDataFormat";
import type { LoaderContext } from "@ddt/flash/system/LoaderContext";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";

export class DisplayLoader extends BaseLoader {
  declare _displayLoader: Loader;

  static Context: LoaderContext = null;

  constructor(param1: number, param2: string) {
    param1 |= 0;
    super(param1, param2, null);
  }

  loadFromBytes(param1: ByteArray): void {
    super.loadFromBytes(param1);
    this._displayLoader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__onContentLoadComplete"));
    this._displayLoader.contentLoaderInfo.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__onIoError"));
    if (this.type == BaseLoader.MODULE_LOADER) {
      this._displayLoader.loadBytes(param1, DisplayLoader.Context);
    }
    else {
      this._displayLoader.loadBytes(param1);
    }
  }

  __onIoError(param1: IOErrorEvent): void {
    this._displayLoader.contentLoaderInfo.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__onIoError"));
    throw new Error(param1.text + " url: " + this._url);
  }

  __onContentLoadComplete(param1: Event): void {
    this._displayLoader.contentLoaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__onContentLoadComplete"));
    this._displayLoader.contentLoaderInfo.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__onIoError"));
    this.fireCompleteEvent();
    this._displayLoader.unload();
    this._displayLoader = null;
  }

  __onDataLoadComplete(param1: Event): void {
    this.removeEvent();
    this._loader.close();
    if (this._loader.data.length == 0) {
      return;
    }
    LoaderSavingManager.cacheFile(this._url, this._loader.data, true);
    this.loadFromBytes(this._loader.data);
  }

  get content(): any {
    return this._displayLoader.content;
  }

  getLoadDataFormat(): string {
    return URLLoaderDataFormat.BINARY;
  }

  get type(): number {
    return BaseLoader.DISPLAY_LOADER;
  }

}
$class(DisplayLoader, "com.pickgliss.loader.DisplayLoader", {
  fields(this: DisplayLoader) {
    this._displayLoader ??= null;
    this._displayLoader = new Loader();
  },
  describe: "a:content:*:readonly;a:type:int:readonly",
});
