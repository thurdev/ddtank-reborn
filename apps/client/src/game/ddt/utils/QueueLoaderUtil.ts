// Gerado de `ddt/utils/QueueLoaderUtil.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { UIModuleSmallLoading } from "../view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import type { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";

export class QueueLoaderUtil extends EventDispatcher {
  declare _loaders: BaseLoader[];
  declare _isSmallLoading: boolean;

  constructor() {
    super();
    $init(this);
    this._loaders = [];
  }

  addLoader(param1: BaseLoader): void {
    this._loaders.push(param1);
  }

  start(param1: boolean = true): void {
    this._isSmallLoading = param1;
    if (this._isSmallLoading) {
      UIModuleSmallLoading.Instance.progress = 0;
      UIModuleSmallLoading.Instance.show();
      UIModuleSmallLoading.Instance.addEventListener("close", $m(this, "__onClose"));
    }
    this.tryLoadNext();
  }

  reset(): void {
    this.removeEvent();
    this._loaders.splice(0, this._loaders.length);
  }

  dispose(): void {
    this.removeEvent();
    this._loaders = null;
  }

  removeEvent(): void {
    var _loc1_: number = 0;
    _loc1_ = 0;
    while (_loc1_ < this._loaders.length) {
      this._loaders[_loc1_].removeEventListener("complete", $m(this, "__loadNext"));
      if (this._isSmallLoading) {
        this._loaders[_loc1_].removeEventListener("progress", $m(this, "__progress"));
      }
      _loc1_++;
    }
  }

  isAllComplete(): boolean {
    var _loc1_: number = 0;
    _loc1_ = 0;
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
    _loc1_ = 0;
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
    _loc1_ = 0;
    while (_loc1_ < this._loaders.length) {
      if (this._loaders[_loc1_].isComplete) {
        _loc2_++;
      }
      _loc1_++;
    }
    return _loc2_;
  }

  get length(): number {
    return this._loaders.length;
  }

  get loaders(): BaseLoader[] {
    return this._loaders;
  }

  __loadNext(param1: LoaderEvent): void {
    var _loc2_: BaseLoader = $as(param1.loader, BaseLoader);
    _loc2_.removeEventListener("complete", $m(this, "__loadNext"));
    if (this._isSmallLoading) {
      _loc2_.removeEventListener("progress", $m(this, "__progress"));
    }
    this.dispatchEvent(new Event("change"));
    this.tryLoadNext();
  }

  __progress(param1: LoaderEvent): void {
    var _loc3_: number = 0;
    var _loc2_: number = this._loaders.length;
    var _loc4_: number = ((_loc3_ = this.completeCount) / _loc2_ + 1 / _loc2_ * param1.loader.progress) * 100;
    UIModuleSmallLoading.Instance.progress = int(_loc4_);
    if (_loc4_ < 100) {
      UIModuleSmallLoading.Instance.show();
    }
  }

  tryLoadNext(): void {
    var _loc1_: number = 0;
    var _loc2_: number = this._loaders.length;
    _loc1_ = 0;
    while (_loc1_ < _loc2_) {
      if (!this._loaders[_loc1_].isComplete) {
        this._loaders[_loc1_].addEventListener("complete", $m(this, "__loadNext"));
        if (this._isSmallLoading) {
          this._loaders[_loc1_].addEventListener("progress", $m(this, "__progress"));
        }
        LoaderManager.Instance.startLoad(this._loaders[_loc1_]);
        return;
      }
      _loc1_++;
    }
    this.reset();
    this.dispatchEvent(new Event("complete"));
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener("close", $m(this, "__onClose"));
  }

  __onClose(param1: Event): void {
    this.reset();
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener("close", $m(this, "__onClose"));
    this.dispatchEvent(new Event("close"));
  }

}
$class(QueueLoaderUtil, "ddt.utils.QueueLoaderUtil", {
  implements: [Disposeable],
  fields(this: QueueLoaderUtil) {
    this._loaders ??= null;
    this._isSmallLoading ??= false;
  },
  describe: "a:completeCount:int:readonly;a:length:int:readonly;a:loaders:__AS3__.vec::Vector.<com.pickgliss.loader::BaseLoader>:readonly",
});
