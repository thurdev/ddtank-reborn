// Gerado de `com/pickgliss/loader/LoaderQueue.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { LoaderEvent } from "./LoaderEvent";
import { LoaderManager } from "./LoaderManager";
import { Event } from "@ddt/flash/events/Event";
import type { BaseLoader } from "./BaseLoader";

export class LoaderQueue extends EventDispatcher {
  declare _loaders: BaseLoader[];

  constructor() {
    super();
    $init(this);
    this._loaders = [];
  }

  addLoader(param1: BaseLoader): void {
    this._loaders.push(param1);
  }

  start(): void {
    var _loc1_: number = this._loaders.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      if (this._loaders == null) {
        return;
      }
      this._loaders[_loc2_].addEventListener(LoaderEvent.COMPLETE, $m(this, "__loadComplete"));
      LoaderManager.Instance.startLoad(this._loaders[_loc2_]);
      _loc2_++;
    }
    if (_loc1_ == 0) {
      this.dispatchEvent(new Event(Event.COMPLETE));
    }
  }

  dispose(): void {
    this.removeEvent();
    this._loaders = null;
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._loaders.length) {
      this._loaders[_loc1_].removeEventListener(LoaderEvent.COMPLETE, $m(this, "__loadComplete"));
      _loc1_++;
    }
  }

  get length(): number {
    return this._loaders.length;
  }

  get loaders(): BaseLoader[] {
    return this._loaders;
  }

  __loadComplete(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__loadComplete"));
    if (this.isComplete) {
      this.removeEvent();
      this.dispatchEvent(new Event(Event.COMPLETE));
    }
  }

  get isComplete(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this._loaders.length) {
      if (!this._loaders[_loc1_].isComplete) {
        return false;
      }
      _loc1_++;
    }
    return true;
  }

}
$class(LoaderQueue, "com.pickgliss.loader.LoaderQueue", {
  fields(this: LoaderQueue) {
    this._loaders ??= null;
  },
  describe: "a:length:int:readonly;a:loaders:__AS3__.vec::Vector.<com.pickgliss.loader::BaseLoader>:readonly;a:isComplete:Boolean:readonly",
});
