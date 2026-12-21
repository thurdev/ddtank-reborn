// Gerado de `com/pickgliss/loader/LoaderManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $keys, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Dictionary } from "@ddt/flash/utils/Dictionary";
import { BaseLoader } from "./BaseLoader";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { BitmapLoader } from "./BitmapLoader";
import { TextLoader } from "./TextLoader";
import { DisplayLoader } from "./DisplayLoader";
import { CompressTextLoader } from "./CompressTextLoader";
import { ModuleLoader } from "./ModuleLoader";
import { RequestLoader } from "./RequestLoader";
import { CompressRequestLoader } from "./CompressRequestLoader";
import { LoaderEvent } from "./LoaderEvent";
import { LoaderSavingManager } from "./LoaderSavingManager";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { setTimeout } from "@ddt/flash/utils/functions";
import type { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import type { ByteArray } from "@ddt/flash/utils/ByteArray";
import type { LoaderContext } from "@ddt/flash/system/LoaderContext";

export class LoaderManager extends EventDispatcher {
  declare _loadMode: number;
  declare _loaderIdCounter: number;
  declare _loaderSaveByID: Dictionary;
  declare _loaderSaveByPath: Dictionary;
  declare _loadingLoaderList: BaseLoader[];
  declare _waitingLoaderList: BaseLoader[];

  static readonly ALLOW_MUTI_LOAD_COUNT: number = 8;
  static readonly LOAD_FROM_LOCAL: number = 2;
  static readonly LOAD_FROM_WEB: number = 1;
  static readonly LOAD_NOT_SET: number = 0;
  static _instance: LoaderManager = null;

  constructor() {
    super();
    $init(this);
    this._loaderSaveByID = new Dictionary();
    this._loaderSaveByPath = new Dictionary();
    this._loadingLoaderList = [];
    this._waitingLoaderList = [];
    this.initLoadMode();
  }

  static get Instance(): LoaderManager {
    if (LoaderManager._instance == null) {
      LoaderManager._instance = new LoaderManager();
    }
    return LoaderManager._instance;
  }

  creatLoaderByType(param1: string, param2: number, param3: URLVariables, param4: string, param5: ApplicationDomain): BaseLoader {
    param2 |= 0;
    var _loc6_: BaseLoader = null;
    switch (param2) {
      case BaseLoader.BITMAP_LOADER:
        _loc6_ = new BitmapLoader(this.getNextLoaderID(), param1);
        break;
      case BaseLoader.TEXT_LOADER:
        _loc6_ = new TextLoader(this.getNextLoaderID(), param1, param3);
        break;
      case BaseLoader.DISPLAY_LOADER:
        _loc6_ = new DisplayLoader(this.getNextLoaderID(), param1);
        break;
      case BaseLoader.BYTE_LOADER:
        _loc6_ = new BaseLoader(this.getNextLoaderID(), param1);
        break;
      case BaseLoader.COMPRESS_TEXT_LOADER:
        _loc6_ = new CompressTextLoader(this.getNextLoaderID(), param1, param3);
        break;
      case BaseLoader.MODULE_LOADER:
        _loc6_ = new ModuleLoader(this.getNextLoaderID(), param1, param5);
        break;
      case BaseLoader.REQUEST_LOADER:
        _loc6_ = new RequestLoader(this.getNextLoaderID(), param1, param3, param4);
        break;
      case BaseLoader.COMPRESS_REQUEST_LOADER:
        _loc6_ = new CompressRequestLoader(this.getNextLoaderID(), param1, param3, param4);
    }
    return _loc6_;
  }

  getLoadMode(): number {
    return this._loadMode;
  }

  creatLoader(param1: string, param2: number, param3: URLVariables = null, param4: string = "GET", param5: ApplicationDomain = null): any {
    param2 |= 0;
    var _loc6_: BaseLoader = null;
    param1 = param1.toLowerCase();
    var _loc7_: string = this.fixedVariablesURL(param1, param2, param3);
    _loc6_ = this.getLoaderByURL(_loc7_, param3);
    if (_loc6_ == null) {
      _loc6_ = this.creatLoaderByType(_loc7_, param2, param3, param4, param5);
    }
    else {
      _loc6_.domain = param5;
    }
    if (param2 != BaseLoader.REQUEST_LOADER && param2 != BaseLoader.COMPRESS_REQUEST_LOADER && param2 != BaseLoader.BITMAP_LOADER) {
      this._loaderSaveByID.set(_loc6_.id, _loc6_);
      this._loaderSaveByPath.set(_loc6_.url, _loc6_);
    }
    return _loc6_;
  }

  creatLoaderOriginal(param1: string, param2: number, param3: URLVariables = null, param4: string = "GET"): any {
    param2 |= 0;
    var _loc5_: BaseLoader = null;
    var _loc6_: string = this.fixedVariablesURL(param1, param2, param3);
    _loc5_ = this.getLoaderByURL(_loc6_, param3);
    if (_loc5_ == null) {
      _loc5_ = this.creatLoaderByType(_loc6_, param2, param3, param4, null);
    }
    if (param2 != BaseLoader.REQUEST_LOADER && param2 != BaseLoader.COMPRESS_REQUEST_LOADER && param2 != BaseLoader.BITMAP_LOADER) {
      this._loaderSaveByID.set(_loc5_.id, _loc5_);
      this._loaderSaveByPath.set(_loc5_.url, _loc5_);
    }
    return _loc5_;
  }

  creatAndStartLoad(param1: string, param2: number, param3: URLVariables = null): BaseLoader {
    param2 |= 0;
    var _loc4_: BaseLoader = this.creatLoader(param1, param2, param3);
    this.startLoad(_loc4_);
    return _loc4_;
  }

  getLoaderByID(param1: number): BaseLoader {
    param1 |= 0;
    return this._loaderSaveByID.get(param1);
  }

  getLoaderByURL(param1: string, param2: URLVariables): BaseLoader {
    return this._loaderSaveByPath.get(param1);
  }

  getNextLoaderID(): number {
    return this._loaderIdCounter++;
  }

  saveFileToLocal(param1: BaseLoader): void {
  }

  startLoad(param1: BaseLoader, param2: boolean = false): void {
    if (param1) {
      param1.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadFinish"));
    }
    if (param1.isComplete) {
      param1.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE, param1));
      return;
    }
    var _loc3_: ByteArray = LoaderSavingManager.loadCachedFile(param1.url, true);
    if (_loc3_) {
      param1.loadFromBytes(_loc3_);
      return;
    }
    if (this._loadingLoaderList.length >= LoaderManager.ALLOW_MUTI_LOAD_COUNT && !param2 || this.getLoadMode() == LoaderManager.LOAD_NOT_SET) {
      if (this._waitingLoaderList.indexOf(param1) == -1) {
        this._waitingLoaderList.push(param1);
      }
    }
    else {
      if (this._loadingLoaderList.indexOf(param1) == -1) {
        this._loadingLoaderList.push(param1);
      }
      if (this.getLoadMode() == LoaderManager.LOAD_FROM_WEB || param1.type == BaseLoader.TEXT_LOADER) {
        param1.loadFromWeb();
      }
      else if (this.getLoadMode() == LoaderManager.LOAD_FROM_LOCAL) {
        param1.getFilePathFromExternal();
      }
    }
  }

  __onLoadFinish(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadFinish"));
    this._loadingLoaderList.splice(this._loadingLoaderList.indexOf(param1.loader), 1);
    this.tryLoadWaiting();
  }

  initLoadMode(): void {
    if (!ExternalInterface.available) {
      this.setFlashLoadWeb();
      return;
    }
    ExternalInterface.addCallback("SetFlashLoadExternal", $m(this, "setFlashLoadExternal"));
    setTimeout($m(this, "setFlashLoadWeb"), 200);
  }

  onExternalLoadStop(param1: number, param2: string): void {
    param1 |= 0;
    var _loc3_: BaseLoader = this.getLoaderByID(param1);
    _loc3_.loadFromExternal(param2);
  }

  setFlashLoadExternal(): void {
    this._loadMode = LoaderManager.LOAD_FROM_LOCAL;
    ExternalInterface.addCallback("ExternalLoadStop", $m(this, "onExternalLoadStop"));
    this.tryLoadWaiting();
  }

  setFlashLoadWeb(): void {
    this._loadMode = LoaderManager.LOAD_FROM_WEB;
    this.tryLoadWaiting();
  }

  tryLoadWaiting(): void {
    var _loc2_: BaseLoader = null;
    var _loc1_: number = 0;
    while (_loc1_ < this._waitingLoaderList.length) {
      if (this._loadingLoaderList.length < LoaderManager.ALLOW_MUTI_LOAD_COUNT) {
        _loc2_ = this._waitingLoaderList.shift();
        this.startLoad(_loc2_);
      }
      _loc1_++;
    }
  }

  setup(param1: LoaderContext, param2: string): void {
    DisplayLoader.Context = param1;
    TextLoader.TextLoaderKey = param2;
    LoaderSavingManager.setup();
  }

  fixedVariablesURL(param1: string, param2: number, param3: URLVariables): string {
    param2 |= 0;
    var _loc4_: string = null;
    var _loc5_: number = 0;
    var _loc6_: any = null;
    if (param2 != BaseLoader.REQUEST_LOADER && param2 != BaseLoader.COMPRESS_REQUEST_LOADER) {
      _loc4_ = "";
      if (param3 == null) {
        param3 = new URLVariables();
      }
      if (param2 == BaseLoader.BYTE_LOADER || param2 == BaseLoader.DISPLAY_LOADER || param2 == BaseLoader.BITMAP_LOADER || param2 == BaseLoader.MODULE_LOADER) {
        $dset(param3, "lv", LoaderSavingManager.Version);
      }
      else if (param2 == BaseLoader.COMPRESS_TEXT_LOADER || param2 == BaseLoader.TEXT_LOADER) {
        $dset(param3, "rnd", TextLoader.TextLoaderKey);
      }
      _loc5_ = 0;
      for (_loc6_ of $keys(param3)) {
        if (_loc5_ >= 1) {
          _loc4_ += "&" + _loc6_ + "=" + param3[_loc6_];
        }
        else {
          _loc4_ += _loc6_ + "=" + param3[_loc6_];
        }
        _loc5_++;
      }
      return param1 + "?" + _loc4_;
    }
    return param1;
  }

}
$class(LoaderManager, "com.pickgliss.loader.LoaderManager", {
  fields(this: LoaderManager) {
    this._loadMode = 0;
    this._loaderIdCounter = 0;
    this._loaderSaveByID ??= null;
    this._loaderSaveByPath ??= null;
    this._loadingLoaderList ??= null;
    this._waitingLoaderList ??= null;
  },
});
