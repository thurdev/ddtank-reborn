// Gerado de `littleGame/MonsterLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $each, $init, $m, $pre, int, trace } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { Disposeable } from "../com/pickgliss/ui/core/Disposeable";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { CharacterFactory } from "../CharacterFactory";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import type { Event } from "@ddt/flash/events/Event";

export class MonsterLoader extends EventDispatcher {
  declare _loaded: number;
  declare _total: number;
  declare _monsters: any[];
  declare _loaders: BaseLoader[];
  declare _shutdown: boolean;

  constructor(monsters: any[]) {
    var $pre__monsters: any[] = null;
    $pre__monsters = monsters;
    super(...$pre(new.target, { "_monsters": $pre__monsters }, []) as []);
    $init(this);
  }

  dispose(): void {
    this._loaders = null;
  }

  startup(): void {
    var monster: string = null;
    var loader: BaseLoader = null;
    for (monster of $each(this._monsters)) {
      loader = LoaderManager.Instance.creatLoader(PathManager.solveASTPath(monster), BaseLoader.BYTE_LOADER);
      if (CharacterFactory.Instance.hasFile(loader.url)) {
        ++this._loaded;
        this.complete();
      }
      else {
        loader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loaderError"));
        loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__dataComplete"));
        LoaderManager.Instance.startLoad(loader);
        this._loaders.push(loader);
      }
    }
  }

  __loaderError(event: LoaderEvent): void {
    var loader: BaseLoader = $as(event.currentTarget, BaseLoader);
    loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__dataComplete"));
    loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loaderError"));
    trace("MonsterLoader__loaderError:" + event.loader.url);
  }

  shutdown(): void {
    this._shutdown = true;
  }

  __dataComplete(event: Event): void {
    var dataLoader: BaseLoader = $as(event.currentTarget, BaseLoader);
    dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__loaderError"));
    dataLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__dataComplete"));
    var bytes: ByteArray = $as(dataLoader.content, ByteArray);
    CharacterFactory.Instance.addFile(dataLoader.url, bytes);
    var idx: number = this._loaders.indexOf(dataLoader);
    if (idx >= 0) {
      this._loaders.splice(idx, 1);
    }
    ++this._loaded;
    this.complete();
  }

  complete(): void {
    if (this._loaded >= this._total && !this._shutdown) {
      this.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE, null));
    }
  }

  get progress(): number {
    return int(this._loaded / this._total * 100);
  }

  unload(): void {
  }

}
$class(MonsterLoader, "littleGame.MonsterLoader", {
  implements: [Disposeable],
  fields(this: MonsterLoader) {
    this._loaded ??= 0;
    this._total ??= 0;
    this._monsters ??= null;
    this._loaders ??= null;
    this._shutdown = false;
    this._loaders = [];
    this._total = this._monsters.length;
  },
  describe: "a:progress:int:readonly",
});
