// Gerado de `road7th/loader/BallLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, $pre } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { DataLoader } from "./DataLoader";
import { URLLoaderDataFormat } from "@ddt/flash/net/URLLoaderDataFormat";
import { Event } from "@ddt/flash/events/Event";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { PathManager } from "../manager/PathManager";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { Log } from "../debug/Log";
import { Loader } from "@ddt/flash/display/Loader";
import { Global } from "../core/Global";
import { LoaderInfo } from "@ddt/flash/display/LoaderInfo";
import { BallManager } from "../manager/BallManager";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { LoaderEvent } from "../events/LoaderEvent";
import type { BallInfo } from "../game/model/BallInfo";

export class BallLoader extends EventDispatcher {
  declare _ball: BallInfo;
  declare _bulletLoader: DataLoader;
  declare _blastOutLoader: DataLoader;
  declare _craterLoader: DataLoader;
  declare _craterBrinkLoader: DataLoader;
  declare _startup: boolean;
  declare _loadedCount: number;

  constructor(ball: BallInfo) {
    var $pre__ball: BallInfo = null;
    $pre__ball = ball;
    super(...$pre(new.target, { "_ball": $pre__ball }, []) as []);
    $init(this);
  }

  startup(): void {
    if (!this._startup) {
      this._bulletLoader = new DataLoader();
      this._bulletLoader.dataFormat = URLLoaderDataFormat.BINARY;
      this._bulletLoader.addEventListener(Event.COMPLETE, $m(this, "__bulletDataComplete"));
      this._bulletLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      this._bulletLoader.load(new URLRequest(PathManager.solveBullet(this._ball.blastOutID)));
      this._blastOutLoader = new DataLoader();
      this._blastOutLoader.dataFormat = URLLoaderDataFormat.BINARY;
      this._blastOutLoader.addEventListener(Event.COMPLETE, $m(this, "__blastOutDataComplete"));
      this._blastOutLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      this._blastOutLoader.load(new URLRequest(PathManager.solveBlastOut(this._ball.ID)));
      this._craterLoader = new DataLoader();
      this._craterLoader.dataFormat = URLLoaderDataFormat.BINARY;
      this._craterLoader.addEventListener(Event.COMPLETE, $m(this, "__craterDataComplete"));
      this._craterLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      this._craterLoader.load(new URLRequest(PathManager.solveCrater(this._ball.craterID)));
      this._craterBrinkLoader = new DataLoader();
      this._craterBrinkLoader.dataFormat = URLLoaderDataFormat.BINARY;
      this._craterBrinkLoader.addEventListener(Event.COMPLETE, $m(this, "__craterBrinkDataComplete"));
      this._craterBrinkLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      this._craterBrinkLoader.load(new URLRequest(PathManager.solveCraterBrink(this._ball.craterID)));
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

  __craterBrinkDataComplete(event: Event): void {
    var dataLoader: DataLoader = $as(event.currentTarget, DataLoader);
    dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__craterBrinkDataComplete"));
    dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__craterBrinkComplete"));
    loader.loadBytes(dataLoader.data, Global.Context);
  }

  __craterBrinkComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__craterBrinkComplete"));
    BallManager.addBombAsset(this._ball.ID, (loaderInfo.content as Bitmap), BallManager.CREATER_BRINK);
    ++this._loadedCount;
    this.complete();
  }

  __craterDataComplete(event: Event): void {
    var dataLoader: DataLoader = $as(event.currentTarget, DataLoader);
    dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__craterDataComplete"));
    dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__craterComplete"));
    loader.loadBytes(dataLoader.data, Global.Context);
  }

  __craterComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__craterComplete"));
    BallManager.addBombAsset(this._ball.ID, (loaderInfo.content as Bitmap), BallManager.CRATER);
    ++this._loadedCount;
    this.complete();
  }

  __blastOutDataComplete(event: Event): void {
    var dataLoader: DataLoader = $as(event.currentTarget, DataLoader);
    dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__blastOutDataComplete"));
    dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__blastOutComplete"));
    loader.loadBytes(dataLoader.data, Global.Context);
  }

  __blastOutComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__blastOutComplete"));
    ++this._loadedCount;
    this.complete();
    loaderInfo.loader.unload();
  }

  __bulletDataComplete(event: Event): void {
    var dataLoader: DataLoader = $as(event.currentTarget, DataLoader);
    dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__bulletDataComplete"));
    dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__bulletComplete"));
    loader.loadBytes(dataLoader.data, Global.Context);
  }

  __bulletComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__bulletComplete"));
    ++this._loadedCount;
    this.complete();
    loaderInfo.loader.unload();
  }

  get progress(): number {
    return this._loadedCount / 4;
  }

  complete(): void {
    if (this._loadedCount >= 4) {
      this.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE));
    }
  }

}
$class(BallLoader, "road7th.loader.BallLoader", {
  fields(this: BallLoader) {
    this._ball ??= null;
    this._bulletLoader ??= null;
    this._blastOutLoader ??= null;
    this._craterLoader ??= null;
    this._craterBrinkLoader ??= null;
    this._startup = false;
    this._loadedCount = 0;
  },
  describe: "a:progress:Number:readonly",
});
