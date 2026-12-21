// Gerado de `com/pickgliss/loader/LoaderSavingManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $each, $init, $keys, $m, $statics, XML, XMLList, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { SharedObject } from "@ddt/flash/net/SharedObject";
import { Shape } from "@ddt/flash/display/Shape";
import { NetStatusEvent } from "@ddt/flash/events/NetStatusEvent";
import { Event } from "@ddt/flash/events/Event";
import { SharedObjectFlushStatus } from "@ddt/flash/net/SharedObjectFlushStatus";
import { getTimer } from "@ddt/flash/utils/functions";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import type { Timer } from "@ddt/flash/utils/Timer";

export class LoaderSavingManager extends EventDispatcher {
  static readonly LOCAL_FILE: string = "7road/files";
  static _cacheFile: boolean = false;
  static _version: number = 0;
  static _files: any = null;
  static _saveTimer: Timer = null;
  static _so: SharedObject = null;
  static _changed: boolean = false;
  static _save: any[] = null;
  static readonly READ_ERROR_ID: number = 2030;
  static ReadShareError: boolean = false;
  static readonly _reg1: RegExp = /http:\/\/[\w|.|:]+\//i;
  static readonly _reg2: RegExp = /[:|.|\/]/g;
  static _isSaving: boolean = false;
  declare static _shape: Shape;
  static _retryCount: number = 0;

  constructor() {
    super();
    $init(this);
  }

  static get Version(): number {
    return LoaderSavingManager._version;
  }

  static set cacheAble(param1: boolean) {
    LoaderSavingManager._cacheFile = param1;
  }

  static get cacheAble(): boolean {
    return true;
  }

  static setup(): void {
    LoaderSavingManager._cacheFile = false;
    LoaderSavingManager._save = new Array();
    LoaderSavingManager.loadFilesInLocal();
  }

  static applyUpdate(param1: number, param2: number, param3: any[]): void {
    param1 |= 0; param2 |= 0;
    var _loc4_: any[] = null;
    var _loc5_: string = null;
    var _loc6_: any[] = null;
    var _loc7_: any = null;
    var _loc8_: string = null;
    var _loc9_: string = null;
    if (param2 <= param1) {
      return;
    }
    if (LoaderSavingManager._version < param2) {
      if (LoaderSavingManager._version < param1) {
        $dset(LoaderSavingManager._so.data, "data", LoaderSavingManager._files = new Object());
      }
      else {
        _loc4_ = new Array();
        for (_loc5_ of $each(param3)) {
          _loc9_ = LoaderSavingManager.getPath(_loc5_);
          _loc9_ = _loc9_.replace("*", "\\w*");
          _loc4_.push(new RegExp("^" + _loc9_));
        }
        _loc6_ = new Array();
        for (_loc7_ of $keys(LoaderSavingManager._files)) {
          _loc7_ = _loc7_.toLocaleLowerCase();
          if (LoaderSavingManager.hasUpdate(_loc7_, _loc4_)) {
            _loc6_.push(_loc7_);
          }
        }
        for (_loc8_ of $each(_loc6_)) {
          delete LoaderSavingManager._files[_loc8_];
        }
      }
      LoaderSavingManager._version = param2;
      $dset(LoaderSavingManager._files, "version", param2);
      LoaderSavingManager._changed = true;
    }
  }

  static clearFiles(param1: string): void {
    var _loc2_: any[] = null;
    var _loc3_: string = null;
    var _loc4_: any[] = null;
    var _loc5_: any = null;
    var _loc6_: string = null;
    if (LoaderSavingManager._files) {
      _loc2_ = new Array();
      _loc3_ = LoaderSavingManager.getPath(param1);
      _loc3_ = _loc3_.replace("*", "\\w*");
      _loc2_.push(new RegExp("^" + _loc3_));
      _loc4_ = new Array();
      for (_loc5_ of $keys(LoaderSavingManager._files)) {
        _loc5_ = _loc5_.toLocaleLowerCase();
        if (LoaderSavingManager.hasUpdate(_loc5_, _loc2_)) {
          _loc4_.push(_loc5_);
        }
      }
      for (_loc6_ of $each(_loc4_)) {
        delete LoaderSavingManager._files[_loc6_];
      }
      try {
        if (LoaderSavingManager._cacheFile) {
          LoaderSavingManager._so.flush(20 * 1024 * 1024);
        }
        return;
      } catch (e: any) {
        return;
      }
    }
    else {
      return;
    }
  }

  static loadFilesInLocal(): void {
    try {
      LoaderSavingManager._so = SharedObject.getLocal(LoaderSavingManager.LOCAL_FILE, "/");
      LoaderSavingManager._so.addEventListener(NetStatusEvent.NET_STATUS, $m(LoaderSavingManager, "__netStatus"));
      LoaderSavingManager._files = LoaderSavingManager._so.data["data"];
      if (LoaderSavingManager._files == null) {
        LoaderSavingManager._files = new Object();
        $dset(LoaderSavingManager._so.data, "data", LoaderSavingManager._files);
        $dset(LoaderSavingManager._files, "version", LoaderSavingManager._version = -1);
        LoaderSavingManager._cacheFile = false;
      }
      else {
        LoaderSavingManager._version = int(LoaderSavingManager._files["version"]);
        LoaderSavingManager._cacheFile = true;
      }
      return;
    } catch (e: any) {
      if (e.errorID == LoaderSavingManager.READ_ERROR_ID) {
        LoaderSavingManager.resetErrorVersion();
      }
      return;
    }
  }

  static resetErrorVersion(): void {
    LoaderSavingManager._version = int(Math.random() * -777777);
    LoaderSavingManager.ReadShareError = true;
  }

  static getPath(param1: string): string {
    var _loc2_: number = param1.indexOf("?");
    if (_loc2_ != -1) {
      param1 = param1.substring(0, _loc2_);
    }
    param1 = param1.replace(LoaderSavingManager._reg1, "");
    return param1.replace(LoaderSavingManager._reg2, "-").toLocaleLowerCase();
  }

  static saveFilesToLocal(): void {
    try {
      if (LoaderSavingManager._files && LoaderSavingManager._changed && LoaderSavingManager._cacheFile && !LoaderSavingManager._isSaving) {
        LoaderSavingManager._isSaving = true;
        LoaderSavingManager._shape.addEventListener(Event.ENTER_FRAME, $m(LoaderSavingManager, "save"));
      }
      return;
    } catch (e: any) {
      return;
    }
  }

  static save(param1: Event): void {
    var state: string = null;
    var tick: number = 0;
    var obj: any = null;
    var so: SharedObject = null;
    var event: Event = param1;
    try {
      state = LoaderSavingManager._so.flush(20 * 1024 * 1024);
      if (state != SharedObjectFlushStatus.PENDING) {
        tick = getTimer();
        if (LoaderSavingManager._save.length > 0) {
          obj = LoaderSavingManager._save[0];
          so = SharedObject.getLocal(obj.p, "/");
          $dset(so.data, "data", obj.d);
          so.flush();
          $dset(LoaderSavingManager._files, obj.p, true);
          LoaderSavingManager._so.flush();
          LoaderSavingManager._save.shift();
        }
        if (LoaderSavingManager._save.length == 0) {
          LoaderSavingManager._shape.removeEventListener(Event.ENTER_FRAME, $m(LoaderSavingManager, "save"));
          LoaderSavingManager._changed = false;
          LoaderSavingManager._isSaving = false;
        }
      }
      return;
    } catch (e: any) {
      LoaderSavingManager._shape.removeEventListener(Event.ENTER_FRAME, $m(LoaderSavingManager, "save"));
      return;
    }
  }

  static hasUpdate(param1: string, param2: any[]): boolean {
    var _loc3_: RegExp = null;
    for (_loc3_ of $each(param2)) {
      if ((param1.match(_loc3_) ?? [])) {
        return true;
      }
    }
    return false;
  }

  static loadCachedFile(param1: string, param2: boolean): ByteArray {
    var _loc3_: string = null;
    var _loc4_: number = 0;
    var _loc5_: ByteArray = null;
    var _loc6_: SharedObject = null;
    if (LoaderSavingManager._files) {
      _loc3_ = LoaderSavingManager.getPath(param1);
      _loc4_ = getTimer();
      _loc5_ = LoaderSavingManager.findInSave(_loc3_);
      if (_loc5_ == null && LoaderSavingManager._files[_loc3_]) {
        _loc6_ = SharedObject.getLocal(_loc3_, "/");
        _loc5_ = (_loc6_.data["data"] as ByteArray);
      }
      if (_loc5_) {
        return _loc5_;
      }
    }
    return null;
  }

  static findInSave(param1: string): ByteArray {
    var _loc2_: any = null;
    for (_loc2_ of $each(LoaderSavingManager._save)) {
      if (_loc2_.p == param1) {
        return (_loc2_.d as ByteArray);
      }
    }
    return null;
  }

  static cacheFile(param1: string, param2: ByteArray, param3: boolean): void {
    return;
    var _loc4_: string = null;
    if (LoaderSavingManager._files) {
      _loc4_ = LoaderSavingManager.getPath(param1);
      LoaderSavingManager._save.push({ "p": _loc4_, "d": param2 });
      LoaderSavingManager._changed = true;
    }
  }

  static __netStatus(param1: NetStatusEvent): void {
    switch (param1.info.code) {
      case "SharedObject.Flush.Failed":
        if (LoaderSavingManager._retryCount < 1) {
          LoaderSavingManager._so.flush(20 * 1024 * 1024);
          ++LoaderSavingManager._retryCount;
        }
        else {
          LoaderSavingManager.cacheAble = false;
        }
        break;
      default:
        LoaderSavingManager._retryCount = 0;
    }
  }

  static parseUpdate(param1: XML): void {
    var vs: XMLList = null;
    var unode: XML = null;
    var fromv: number = 0;
    var tov: number = 0;
    var fs: XMLList = null;
    var updatelist: any[] = null;
    var fn: XML = null;
    var config: XML = param1;
    try {
      vs = config.descendants("version");
      for (unode of $each(vs)) {
        fromv = int(unode.attribute("from"));
        tov = int(unode.attribute("to"));
        fs = unode.descendants("file");
        updatelist = new Array();
        for (fn of $each(fs)) {
          updatelist.push(String(fn.attribute("value")));
        }
        LoaderSavingManager.applyUpdate(fromv, tov, updatelist);
      }
    } catch (e: any) {
      LoaderSavingManager._version = -1;
      if (LoaderSavingManager._so) {
        $dset(LoaderSavingManager._so.data, "data", LoaderSavingManager._files = new Object());
      }
      LoaderSavingManager._changed = true;
    }
    LoaderSavingManager.saveFilesToLocal();
  }

  static get hasFileToSave(): boolean {
    return LoaderSavingManager._cacheFile && LoaderSavingManager._changed;
  }

  static clearAllCache(): void {
    var _loc2_: any = null;
    var _loc3_: string = null;
    var _loc4_: SharedObject = null;
    if (!LoaderSavingManager._so) {
      return;
    }
    var _loc1_: any[] = [];
    for (_loc2_ of $keys(LoaderSavingManager._files)) {
      if (_loc2_ != "version") {
        _loc2_ = _loc2_.toLocaleLowerCase();
        _loc1_.push(_loc2_);
        delete LoaderSavingManager._files[_loc2_];
      }
    }
    while (_loc3_ = _loc1_.pop()) {
      _loc4_ = SharedObject.getLocal(_loc3_, "/");
      $dset(_loc4_.data, "data", new Object());
      _loc4_.flush();
    }
    LoaderSavingManager._version = -1;
    $dset(LoaderSavingManager._so.data, "data", LoaderSavingManager._files = new Object());
    $dset(LoaderSavingManager._so, "version", -1);
    LoaderSavingManager._so.flush();
  }

}
$class(LoaderSavingManager, "com.pickgliss.loader.LoaderSavingManager");
$statics(LoaderSavingManager, ["_shape"], () => {
  LoaderSavingManager._shape = new Shape();
});
