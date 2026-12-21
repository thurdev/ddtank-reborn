// Gerado de `road7th/loader/MapLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DataLoader } from "./DataLoader";
import { URLLoaderDataFormat } from "@ddt/flash/net/URLLoaderDataFormat";
import { Event } from "@ddt/flash/events/Event";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { Log } from "../debug/Log";
import { LoaderEvent } from "../events/LoaderEvent";
import { Loader } from "@ddt/flash/display/Loader";
import { Global } from "../core/Global";
import { LoaderInfo } from "@ddt/flash/display/LoaderInfo";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import type { MapInfo } from "../game/model/MapInfo";

export class MapLoader extends EventDispatcher {
  declare _backLoader: DataLoader;
  declare _deadLoader: DataLoader;
  declare _map: MapInfo;
  declare _startup: boolean;
  declare _loadedCount: number;

  constructor(map: MapInfo) {
    super();
    $init(this);
    this._map = map;
  }

  startup(): void {
    if (!this._startup) {
      this._backLoader = new DataLoader();
      this._backLoader.dataFormat = URLLoaderDataFormat.BINARY;
      this._backLoader.addEventListener(Event.COMPLETE, $m(this, "__backDataComplete"));
      this._backLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      this._backLoader.load(new URLRequest(this._map.backPath));
      this._deadLoader = new DataLoader();
      this._deadLoader.dataFormat = URLLoaderDataFormat.BINARY;
      this._deadLoader.addEventListener(Event.COMPLETE, $m(this, "__deadDataComplete"));
      this._deadLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      this._deadLoader.load(new URLRequest(this._map.deadPath));
      this._startup = true;
    }
  }

  __ioError(event: IOErrorEvent): void {
    var loader: DataLoader = $as(event.currentTarget, DataLoader);
    if (loader.tryCount < 10) {
      loader.tryAgain();
    }
    else {
      Log.toTrace("EquipLoader__ioError:" + event.text);
      loader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      ++this._loadedCount;
    }
  }

  complete(): void {
    this.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE));
  }

  __deadDataComplete(event: Event): void {
    var dataLoader: DataLoader = $as(event.currentTarget, DataLoader);
    dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__deadDataComplete"));
    dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__deadComplete"));
    loader.loadBytes(dataLoader.data, Global.Context);
  }

  __deadComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__deadComplete"));
    this._map.deadData = (loaderInfo.content as Bitmap).bitmapData;
    ++this._loadedCount;
    if (this._loadedCount >= 2) {
      this.complete();
    }
  }

  __backDataComplete(event: Event): void {
    var dataLoader: DataLoader = $as(event.currentTarget, DataLoader);
    dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__backDataComplete"));
    dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__backComplete"));
    loader.loadBytes(dataLoader.data, Global.Context);
  }

  __backComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__backComplete"));
    this._map.backData = (loaderInfo.content as Bitmap).bitmapData;
    ++this._loadedCount;
    if (this._loadedCount >= 2) {
      this.complete();
    }
  }

  get progress(): number {
    var rate: number = this._backLoader.bytesTotal > 0 ? Number(this._backLoader.bytesLoaded / this._backLoader.bytesTotal) : Number(0);
    rate += this._deadLoader.bytesTotal > 0 ? this._deadLoader.bytesLoaded / this._deadLoader.bytesTotal : 0;
    rate *= 0.99;
    return rate >> 1;
  }

  dispose(): void {
  }

}
$class(MapLoader, "road7th.loader.MapLoader", {
  fields(this: MapLoader) {
    this._backLoader ??= null;
    this._deadLoader ??= null;
    this._map ??= null;
    this._startup = false;
    this._loadedCount = 0;
  },
  describe: "a:progress:Number:readonly",
});
