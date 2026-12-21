// Gerado de `com/pickgliss/loader/QueueLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../ui/core/Disposeable";
import { LoaderEvent } from "./LoaderEvent";
import { Event } from "@ddt/flash/events/Event";
import { LoaderManager } from "./LoaderManager";
import type { BaseLoader } from "./BaseLoader";

export class QueueLoader extends EventDispatcher {
  declare _loaders: BaseLoader[];

  constructor() {
    super();
    $init(this);
    this._loaders = [];
  }

  addLoader(param1: BaseLoader): void {
    this._loaders.push(param1);
  }

  dispose(): void {
    this.removeEvent();
    this._loaders = null;
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    while (_loc1_ < this._loaders.length) {
      this._loaders[_loc1_].removeEventListener(LoaderEvent.COMPLETE, $m(this, "__loadNext"));
      _loc1_++;
    }
  }

  isAllComplete(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this._loaders.length) {
      if (!this._loaders[_loc1_].isComplete) {
        return false;
      }
      _loc1_++;
    }
    return true;
  }

  isLoading(): boolean {
    var _loc1_: number = 0;
    while (_loc1_ < this._loaders.length) {
      if (this._loaders[_loc1_].isLoading) {
        return true;
      }
      _loc1_++;
    }
    return false;
  }

  get completeCount(): number {
    var _loc1_: number = 0;
    var _loc2_: number = 0;
    while (_loc2_ < this._loaders.length) {
      if (this._loaders[_loc2_].isComplete) {
        _loc1_++;
      }
      _loc2_++;
    }
    return _loc1_;
  }

  get length(): number {
    return this._loaders.length;
  }

  get loaders(): BaseLoader[] {
    return this._loaders;
  }

  start(): void {
    this.tryLoadNext();
  }

  __loadNext(param1: LoaderEvent): void {
    param1.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__loadNext"));
    this.dispatchEvent(new Event(Event.CHANGE));
    this.tryLoadNext();
  }

  tryLoadNext(): void {
    if (this._loaders == null) {
      return;
    }
    var _loc1_: number = this._loaders.length;
    var _loc2_: number = 0;
    while (_loc2_ < _loc1_) {
      if (!this._loaders[_loc2_].isComplete) {
        this._loaders[_loc2_].addEventListener(LoaderEvent.COMPLETE, $m(this, "__loadNext"));
        LoaderManager.Instance.startLoad(this._loaders[_loc2_]);
        return;
      }
      _loc2_++;
    }
    this.dispatchEvent(new Event(Event.COMPLETE));
  }

}
$class(QueueLoader, "com.pickgliss.loader.QueueLoader", {
  implements: [Disposeable],
  fields(this: QueueLoader) {
    this._loaders ??= null;
  },
  describe: "a:completeCount:int:readonly;a:length:int:readonly;a:loaders:__AS3__.vec::Vector.<com.pickgliss.loader::BaseLoader>:readonly",
});
