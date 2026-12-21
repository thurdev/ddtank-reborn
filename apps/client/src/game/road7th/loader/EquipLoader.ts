// Gerado de `road7th/loader/EquipLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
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
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { Loader } from "@ddt/flash/display/Loader";
import { Global } from "../core/Global";
import { LoaderInfo } from "@ddt/flash/display/LoaderInfo";
import { GameManager } from "../manager/GameManager";
import { EquipType } from "../data/EquipType";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { LoaderEvent } from "../events/LoaderEvent";
import type { LocalPlayer } from "../game/model/LocalPlayer";

export class EquipLoader extends EventDispatcher {
  declare _weaponLoader: DataLoader;
  declare _hatLoader: DataLoader;
  declare _self: LocalPlayer;
  declare _startup: boolean;
  declare _loadedCount: number;

  constructor(self: LocalPlayer) {
    var $pre__self: LocalPlayer = null;
    $pre__self = self;
    super(...$pre(new.target, { "_self": $pre__self }, []) as []);
    $init(this);
    this._weaponLoader.dataFormat = URLLoaderDataFormat.BINARY;
    this._hatLoader.dataFormat = URLLoaderDataFormat.BINARY;
  }

  startup(): void {
    if (!this._startup) {
      this._weaponLoader.addEventListener(Event.COMPLETE, $m(this, "__weaponDataComplete"));
      this._weaponLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      this._weaponLoader.load(new URLRequest(PathManager.solveWeaponPath(this._self.weaponName)));
      this._hatLoader.addEventListener(Event.COMPLETE, $m(this, "__hatDataComplete"));
      this._hatLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
      this._hatLoader.load(new URLRequest(PathManager.solveHatPath(this._self.playerInfo.sex, this._self.hat)));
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

  __weaponDataComplete(event: Event): void {
    this._weaponLoader.removeEventListener(Event.COMPLETE, $m(this, "__weaponDataComplete"));
    this._weaponLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    var bytes: ByteArray = $as(this._weaponLoader.data, ByteArray);
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__weaponComplete"));
    loader.loadBytes(bytes, Global.Context);
  }

  __hatDataComplete(event: Event): void {
    this._hatLoader.removeEventListener(Event.COMPLETE, $m(this, "__weaponDataComplete"));
    this._hatLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__ioError"));
    var bytes: ByteArray = $as(this._hatLoader.data, ByteArray);
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__hatComplete"));
    loader.loadBytes(bytes, Global.Context);
  }

  __hatComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__hatComplete"));
    GameManager.Instance.storeEquip(EquipType.Hat, (loaderInfo.content as Bitmap).bitmapData);
    ++this._loadedCount;
    if (this._loadedCount >= 2) {
      this.complete();
    }
  }

  __weaponComplete(event: Event): void {
    var loaderInfo: LoaderInfo = $as(event.currentTarget, LoaderInfo);
    loaderInfo.removeEventListener(Event.COMPLETE, $m(this, "__weaponComplete"));
    GameManager.Instance.storeEquip(EquipType.Weapon, (loaderInfo.content as Bitmap).bitmapData);
    ++this._loadedCount;
    if (this._loadedCount >= 2) {
      this.complete();
    }
  }

  get progress(): number {
    var rate: number = this._weaponLoader.bytesLoaded / this._weaponLoader.bytesTotal;
    rate += this._hatLoader.bytesLoaded / this._hatLoader.bytesTotal;
    rate *= 0.99;
    return rate >> 1;
  }

  complete(): void {
    this.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE));
  }

}
$class(EquipLoader, "road7th.loader.EquipLoader", {
  fields(this: EquipLoader) {
    this._weaponLoader = new DataLoader();
    this._hatLoader = new DataLoader();
    this._self ??= null;
    this._startup = false;
    this._loadedCount = 0;
  },
  describe: "a:progress:Number:readonly",
});
