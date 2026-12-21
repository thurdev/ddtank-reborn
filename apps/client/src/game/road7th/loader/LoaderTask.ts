// Gerado de `road7th/loader/LoaderTask.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, XML } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { IProcessObject } from "../interfaces/IProcessObject";
import { MapLoader } from "./MapLoader";
import { BallLoader } from "./BallLoader";
import { DataLoader } from "./DataLoader";
import { EquipLoader } from "./EquipLoader";
import { PathManager } from "../manager/PathManager";
import { getTimer } from "@ddt/flash/utils/functions";
import { ProcessManager } from "../manager/ProcessManager";
import { URLLoaderDataFormat } from "@ddt/flash/net/URLLoaderDataFormat";
import { Event } from "@ddt/flash/events/Event";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { LoaderEvent } from "../events/LoaderEvent";
import { GameManager } from "../manager/GameManager";
import { Loader } from "@ddt/flash/display/Loader";
import { Global } from "../core/Global";
import { LoaderInfo } from "@ddt/flash/display/LoaderInfo";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { Log } from "../debug/Log";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import type { GameInfo } from "../game/model/GameInfo";

export class LoaderTask extends EventDispatcher {
  declare _onProcess: boolean;
  declare _elapsed: number;
  declare _mapLoader: MapLoader;
  declare _ballLoader: BallLoader;
  declare _characterLoader: DataLoader;
  declare _equipLoader: EquipLoader;
  declare _loadedCount: number;
  declare _loadTotal: number;
  declare _path: string[];
  declare _loaders: DataLoader[];
  declare _game: GameInfo;
  declare _loadTime: number;
  declare _flashSite: string;
  declare _backup: string;
  declare _md5Dic: any;
  declare _isSecondLoad: boolean;

  static readonly MD5_OBJECT: any[] = [".swf", ".png"];
  static readonly MAX_COUNT: number = 5;

  constructor(path: string[], game: GameInfo, config: XML, md5Dic: any) {
    var npc: any = null;
    super();
    $init(this);
    this._game = game;
    this._path = path;
    this._md5Dic = md5Dic;
    this._flashSite = String(config.child("FLASHSITE").attribute("value"));
    this._backup = String(config.child("BACKUP_FLASHSITE").attribute("value"));
    for (npc of $each(this._game.map.npcs)) {
      this._path.push(PathManager.solveMapNPCPath(npc));
    }
    this._loadTotal = this._path.length + 4;
  }

  loadCharacter(): void {
    if (!this._onProcess) {
      this._loadTime = getTimer();
      ProcessManager.Instance.addObject(this);
      this._characterLoader = new DataLoader();
      this._characterLoader.dataFormat = URLLoaderDataFormat.BINARY;
      this._characterLoader.addEventListener(Event.COMPLETE, $m(this, "__characterDataComplete"));
      this._characterLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      this._characterLoader.load(new URLRequest(PathManager.solveCharacterPath(this._game.selfGamePlayer.playerInfo.sex)));
      this._equipLoader = new EquipLoader(this._game.selfGamePlayer);
      this._equipLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__equipComplete"));
      this._equipLoader.startup();
    }
  }

  loadOther(): void {
    this._mapLoader = new MapLoader(this._game.map);
    this._ballLoader = new BallLoader(GameManager.creatBall());
    this._mapLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__mapComplete"));
    this._mapLoader.startup();
    this._ballLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__ballComplete"));
    this._ballLoader.startup();
    while (this._path.length > 0 && this._loaders.length < LoaderTask.MAX_COUNT) {
      this.loadNext();
    }
  }

  __equipComplete(event: LoaderEvent): void {
    this._equipLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__equipComplete"));
    ++this._loadedCount;
    if (this._loadedCount >= this._loadTotal) {
      this.complete();
    }
  }

  __ballComplete(event: Event): void {
    this._ballLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__ballComplete"));
    ++this._loadedCount;
    if (this._loadedCount >= this._loadTotal) {
      this.complete();
    }
  }

  __characterDataComplete(event: Event): void {
    var dataLoader: DataLoader = $as(event.currentTarget, DataLoader);
    dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__characterDataComplete"));
    dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__characterComplete"));
    loader.loadBytes(dataLoader.data, Global.Context);
  }

  __characterComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__characterComplete"));
    Global.selfCharacterData = (loaderInfo.content as Bitmap).bitmapData;
    ++this._loadedCount;
    if (this._loadedCount >= this._loadTotal) {
      this.complete();
    }
  }

  __mapComplete(event: Event): void {
    this._mapLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__mapComplete"));
    ++this._loadedCount;
    if (this._loadedCount >= this._loadTotal) {
      this.complete();
    }
  }

  __ioError(event: IOErrorEvent): void {
    var idx: number = 0;
    var dataLoader: DataLoader = $as(event.currentTarget, DataLoader);
    if (dataLoader.tryCount < 10) {
      dataLoader.tryAgain();
    }
    else {
      Log.toTrace("LoaderTask__ioError:" + event.text);
      dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__loaderDataComplete"));
      idx = this._loaders.indexOf(dataLoader);
      if (idx >= 0) {
        this._loaders.splice(idx, 1);
      }
      ++this._loadedCount;
      this.loadNext();
    }
  }

  __loaderDataComplete(event: Event): void {
    Log.toTrace("__loaderDataComplete");
    var dataLoader: DataLoader = $as(event.currentTarget, DataLoader);
    dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__loaderDataComplete"));
    var idx: number = this._loaders.indexOf(dataLoader);
    if (idx >= 0) {
      this._loaders.splice(idx, 1);
    }
    var bytes: ByteArray = dataLoader.data;
    var url: string = dataLoader.url;
    this.analyMd5(bytes, url);
  }

  analyMd5(content: ByteArray, url: string): void {
    this.loadContent(content);
    return;
    var temp: any = null;
    var backloader: any = null;
    var newurl: string = url.replace(this._flashSite, this._backup);
    var name: string = this.getName(url);
    if (Boolean(this._md5Dic[name]) || this.hasHead(content)) {
      if (this.compareMD5(content, name)) {
        temp = new ByteArray();
        content.position = 37;
        content.readBytes(temp);
        this.loadContent(temp);
      }
      else {
        if (this._isSecondLoad) {
          if (ExternalInterface.available) {
            ExternalInterface.call("alert", newurl + ":is old");
          }
        }
        else {
          backloader = new DataLoader();
          backloader.dataFormat = URLLoaderDataFormat.BINARY;
          backloader.addEventListener(Event.COMPLETE, $m(this, "__loaderDataComplete"));
          backloader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
          backloader.load(new URLRequest(newurl));
        }
        this._isSecondLoad = true;
      }
    }
    else {
      this.loadContent(content);
    }
  }

  getName(url: string): string {
    var name: string = "";
    for (var i: number = 0; i < LoaderTask.MD5_OBJECT.length; i++) {
      if (url.indexOf(LoaderTask.MD5_OBJECT[i]) != -1) {
        name = url.substring(url.lastIndexOf("/") + 1, url.indexOf(LoaderTask.MD5_OBJECT[i]) + LoaderTask.MD5_OBJECT[i].length);
      }
    }
    return name.toLowerCase();
  }

  compareMD5(temp: ByteArray, fileName: string): boolean {
    var source: number = 0;
    var target: number = 0;
    var md5Bytes: ByteArray = new ByteArray();
    md5Bytes.writeUTFBytes(this._md5Dic[fileName]);
    md5Bytes.position = 0;
    temp.position = 5;
    while (md5Bytes.bytesAvailable > 0) {
      source = md5Bytes.readByte();
      target = temp.readByte();
      if (source != target) {
        return false;
      }
    }
    return true;
  }

  hasHead(temp: ByteArray): boolean {
    var source: number = 0;
    var target: number = 0;
    var road7Byte: ByteArray = new ByteArray();
    road7Byte.writeUTFBytes("road7");
    road7Byte.position = 0;
    temp.position = 0;
    while (road7Byte.bytesAvailable > 0) {
      source = road7Byte.readByte();
      target = temp.readByte();
      if (source != target) {
        return false;
      }
    }
    return true;
  }

  loadContent(bytes: ByteArray): void {
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__loaderComplete"));
    loader.loadBytes(bytes, Global.Context);
  }

  __loaderComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__loaderComplete"));
    ++this._loadedCount;
    this.loadNext();
  }

  loadNext(): void {
    var path: any = null;
    var loader: any = null;
    if (this._loadedCount >= this._loadTotal) {
      this.complete();
    }
    else if (this._path.length > 0 && this._loaders.length < LoaderTask.MAX_COUNT) {
      path = this._path.shift();
      loader = new DataLoader();
      loader.dataFormat = URLLoaderDataFormat.BINARY;
      this._loaders.push(loader);
      loader.addEventListener(Event.COMPLETE, $m(this, "__loaderDataComplete"));
      loader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      loader.load(new URLRequest(path));
    }
  }

  complete(): void {
    this._loadTime = getTimer() - this._loadTime;
    ProcessManager.Instance.removeObject(this);
    this.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE));
  }

  get loadTime(): number {
    return this._loadTime;
  }

  get progress(): number {
    var loader: any = null;
    var rate: number = Number(this._mapLoader.progress >= 1 ? 0 : Number(this._mapLoader.progress / this._loadTotal));
    rate = Number(this._equipLoader.progress >= 1 ? 0 : Number(this._equipLoader.progress / this._loadTotal));
    rate += this._ballLoader.progress >= 1 ? 0 : this._ballLoader.progress / this._loadTotal;
    if (this._characterLoader.bytesTotal > 0) {
      rate += this._characterLoader.bytesLoaded >= this._characterLoader.bytesTotal ? 0 : this._characterLoader.bytesLoaded / this._characterLoader.bytesTotal / this._loadTotal;
    }
    for (loader of $each(this._loaders)) {
      if (loader.bytesTotal > 0) {
        rate += loader.bytesLoaded / loader.bytesTotal >= 1 ? 0 : loader.bytesLoaded / loader.bytesTotal / this._loadTotal;
      }
    }
    return Number(rate + this._loadedCount / this._loadTotal);
  }

  get onProcess(): boolean {
    return this._onProcess;
  }

  set onProcess(val: boolean) {
    this._onProcess = val;
  }

  get priority(): number {
    return 0;
  }

  process(rate: number): void {
    rate = +rate;
    this.dispatchEvent(new LoaderEvent(LoaderEvent.PROGRESS));
  }

  dispose(): void {
  }

}
$class(LoaderTask, "road7th.loader.LoaderTask", {
  implements: [IProcessObject],
  fields(this: LoaderTask) {
    this._onProcess = false;
    this._elapsed = 0;
    this._mapLoader ??= null;
    this._ballLoader ??= null;
    this._characterLoader ??= null;
    this._equipLoader ??= null;
    this._loadedCount ??= 0;
    this._loadTotal ??= 0;
    this._path ??= null;
    this._loaders = [];
    this._game ??= null;
    this._loadTime = 0;
    this._flashSite = "";
    this._backup = "";
    this._md5Dic = null;
    this._isSecondLoad = false;
  },
  describe: "a:loadTime:int:readonly;a:progress:Number:readonly;a:onProcess:Boolean:readwrite;a:priority:int:readonly",
});
