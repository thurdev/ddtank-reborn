// Gerado de `ddt/loader/MapLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Bitmap } from "@ddt/flash/display/Bitmap";
import { DisplayLoader } from "../../com/pickgliss/loader/DisplayLoader";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../manager/PathManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { Event } from "@ddt/flash/events/Event";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import type { MapInfo } from "../data/map/MapInfo";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";

export class MapLoader extends EventDispatcher {
  declare _info: MapInfo;
  declare _back: Bitmap;
  declare _fore: Bitmap;
  declare _dead: Bitmap;
  declare _middle: DisplayObject;
  declare _loaderBack: DisplayLoader;
  declare _loaderFore: DisplayLoader;
  declare _loaderDead: DisplayLoader;
  declare _loaderMiddle: DisplayLoader;
  declare _count: number;
  declare _total: number;
  declare _loadCompleted: boolean;

  constructor(param1: MapInfo) {
    super();
    $init(this);
    this._info = param1;
  }

  get info(): MapInfo {
    return this._info;
  }

  get backBmp(): Bitmap {
    return this._back;
  }

  get foreBmp(): Bitmap {
    return this._fore;
  }

  get deadBmp(): Bitmap {
    return this._dead;
  }

  get middle(): DisplayObject {
    return this._middle;
  }

  get completed(): boolean {
    return this._loadCompleted;
  }

  load(): void {
    this._count = 0;
    this._total = 0;
    this._loadCompleted = false;
    if (this._info.DeadPic != "") {
      ++this._total;
      this._loaderDead = LoaderManager.Instance.creatLoader(PathManager.solveMapPath(this._info.ID, this._info.DeadPic, "png"), BaseLoader.BITMAP_LOADER);
      this._loaderDead.addEventListener(LoaderEvent.COMPLETE, $m(this, "__deadComplete"));
      LoaderManager.Instance.startLoad(this._loaderDead);
    }
    if (this._info.ForePic != "") {
      ++this._total;
      this._loaderFore = LoaderManager.Instance.creatLoader(PathManager.solveMapPath(this._info.ID, this._info.ForePic, "png"), BaseLoader.BITMAP_LOADER);
      this._loaderFore.addEventListener(LoaderEvent.COMPLETE, $m(this, "__foreComplete"));
      LoaderManager.Instance.startLoad(this._loaderFore);
    }
    ++this._total;
    this._loaderBack = LoaderManager.Instance.creatLoader(PathManager.solveMapPath(this._info.ID, this._info.BackPic, "jpg"), BaseLoader.BITMAP_LOADER);
    this._loaderBack.addEventListener(LoaderEvent.COMPLETE, $m(this, "__backComplete"));
    LoaderManager.Instance.startLoad(this._loaderBack);
  }

  __backComplete(param1: LoaderEvent): void {
    var _loc2_: DisplayLoader = $as(param1.target, DisplayLoader);
    if (_loc2_.isSuccess) {
      this._back = $as(_loc2_.content, Bitmap);
      if (this._back != null) {
        this.count();
      }
    }
  }

  __middleComplete(param1: LoaderEvent): void {
    var _loc2_: DisplayLoader = $as(param1.target, DisplayLoader);
    if (_loc2_.isSuccess) {
      this._middle = _loc2_.content;
    }
    this.count();
  }

  __foreComplete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__foreComplete"));
    if (param1.loader.isSuccess) {
      this._fore = $as(param1.loader.content, Bitmap);
      if (this._fore != null) {
        this.count();
      }
    }
  }

  __deadComplete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__deadComplete"));
    if (param1.loader.isSuccess) {
      this._dead = $as(param1.loader.content, Bitmap);
      if (this._dead != null) {
        this.count();
      }
    }
  }

  count(): void {
    ++this._count;
    if (this._count == this._total) {
      this._loadCompleted = true;
      this.dispatchEvent(new Event(Event.COMPLETE));
    }
  }

  dispose(): void {
    this._info = null;
    ObjectUtils.disposeObject(this._back);
    if (this._back) {
      this._back = null;
    }
    ObjectUtils.disposeObject(this._dead);
    if (this._dead) {
      this._dead = null;
    }
    ObjectUtils.disposeObject(this._fore);
    if (this._fore) {
      this._fore = null;
    }
    if (this._loaderBack) {
      this._loaderBack.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__backComplete"));
    }
    if (this._loaderDead) {
      this._loaderDead.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__deadComplete"));
    }
    if (this._loaderFore) {
      this._loaderFore.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__foreComplete"));
    }
    if (this._loaderMiddle) {
      this._loaderMiddle.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__middleComplete"));
    }
    this._loaderBack = null;
    this._loaderDead = null;
    this._loaderFore = null;
    this._loaderMiddle = null;
  }

}
$class(MapLoader, "ddt.loader.MapLoader", {
  fields(this: MapLoader) {
    this._info ??= null;
    this._back ??= null;
    this._fore ??= null;
    this._dead ??= null;
    this._middle ??= null;
    this._loaderBack ??= null;
    this._loaderFore ??= null;
    this._loaderDead ??= null;
    this._loaderMiddle ??= null;
    this._count ??= 0;
    this._total ??= 0;
    this._loadCompleted ??= false;
  },
  describe: "a:info:ddt.data.map::MapInfo:readonly;a:backBmp:flash.display::Bitmap:readonly;a:foreBmp:flash.display::Bitmap:readonly;a:deadBmp:flash.display::Bitmap:readonly;a:middle:flash.display::DisplayObject:readonly;a:completed:Boolean:readonly",
});
