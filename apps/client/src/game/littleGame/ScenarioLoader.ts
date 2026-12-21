// Gerado de `littleGame/ScenarioLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m, $pre, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { IProcessObject } from "../ddt/interfaces/IProcessObject";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { Grid } from "./data/Grid";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { Endian } from "@ddt/flash/utils/Endian";
import { ProcessManager } from "../ddt/manager/ProcessManager";
import { Event } from "@ddt/flash/events/Event";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { Loader } from "@ddt/flash/display/Loader";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import type { Scenario } from "./model/Scenario";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class ScenarioLoader extends EventDispatcher {
  declare _onProcess: boolean;
  declare _loaded: number;
  declare _total: number;
  declare _w: number;
  declare _h: number;
  declare _localW: number;
  declare _localH: number;
  declare _configBytes: ByteArray;
  declare _grid: Grid;
  declare _resLoader: BaseLoader;
  declare _configLoader: BaseLoader;
  declare _scene: Scenario;
  declare _objectLoaders: BaseLoader[];
  declare _objectLoaded: number;
  declare _configLoaded: number;
  declare _configProcessState: number;
  declare _configReady: boolean;

  static readonly GridProcessCount: number = 5000;
  static readonly ConfigReady: number = 1;
  static readonly ConfigStartProcess: number = 2;
  static readonly ConfigEndProcess: number = 3;
  static readonly ConfigComplete: number = 4;

  constructor(scene: Scenario) {
    var $pre__scene: Scenario = null;
    $pre__scene = scene;
    super(...$pre(new.target, { "_scene": $pre__scene }, []) as []);
    $init(this);
  }

  startup(): void {
    this.loadObjects();
    this.loadConfig();
    this.loadResource();
  }

  loadObjects(): void {
    var loader: BaseLoader = null;
    var objects: any[] = this._scene.objects.split(",");
    this._total = objects.length + 2;
    this._objectLoaders = [];
    var len: number = objects.length;
    for (var i: number = 0; i < len; i++) {
      loader = LoaderManager.Instance.creatLoader(PathManager.solveLittleGameObjectPath(objects[i]), BaseLoader.MODULE_LOADER);
      loader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loaderError"));
      loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__objectComplete"));
      LoaderManager.Instance.startLoad(loader);
      this._objectLoaders.push(loader);
    }
  }

  __loaderError(event: LoaderEvent): void {
    var loader: BaseLoader = $as(event.currentTarget, BaseLoader);
    loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioConfigComplete"));
    loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__objectComplete"));
    loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioResComplete"));
    loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loaderError"));
  }

  __objectComplete(event: LoaderEvent): void {
    var loader: BaseLoader = $as(event.currentTarget, BaseLoader);
    loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__objectComplete"));
    loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loaderError"));
    ++this._objectLoaded;
    ++this._loaded;
    this.complete();
  }

  get progress(): number {
    return int((this._resLoader.progress / this._total + this._configLoader.progress / this._total + this._objectLoaded / this._total + this._configLoaded / this._total) * 100);
  }

  shutdown(): void {
    this._resLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioResComplete"));
    this._configLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioConfigComplete"));
  }

  loadResource(): void {
    this._resLoader = LoaderManager.Instance.creatLoader(PathManager.solveLittleGameResPath(this._scene.id), BaseLoader.MODULE_LOADER);
    this._resLoader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loaderError"));
    this._resLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioResComplete"));
    LoaderManager.Instance.startLoad(this._resLoader);
  }

  __scenarioResComplete(event: LoaderEvent): void {
    var loader: BaseLoader = $as(event.currentTarget, BaseLoader);
    loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioResComplete"));
    loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loaderError"));
    ++this._loaded;
    this.complete();
  }

  loadConfig(): void {
    var args: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(args, "rnd", Math.random());
    this._configLoader = LoaderManager.Instance.creatLoader(PathManager.solveLittleGameConfigPath(this._scene.id), BaseLoader.BYTE_LOADER, args);
    this._configLoader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loaderError"));
    this._configLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioConfigComplete"));
    LoaderManager.Instance.startLoad(this._configLoader);
  }

  __scenarioConfigComplete(event: LoaderEvent): void {
    ++this._loaded;
    var loader: BaseLoader = $as(event.currentTarget, BaseLoader);
    loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioConfigComplete"));
    loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__loaderError"));
    this._configBytes = $as(loader.content, ByteArray);
    this._configBytes.uncompress();
    this._configBytes.endian = Endian.LITTLE_ENDIAN;
    this._w = this._configBytes.readInt();
    this._h = this._configBytes.readInt();
    this._grid = new Grid(this._h, this._w);
    this._total = int(this._total + this._w * this._h / ScenarioLoader.GridProcessCount);
    this._configReady = true;
    this.processConfig();
  }

  processConfig(): void {
    ProcessManager.Instance.addObject(this);
    this._configProcessState = ScenarioLoader.ConfigEndProcess;
  }

  configProcessComplete(): void {
    this._configProcessState = ScenarioLoader.ConfigComplete;
    ProcessManager.Instance.removeObject(this);
  }

  loadConfigData(): void {
    var j: number = 0;
    this._configProcessState = ScenarioLoader.ConfigStartProcess;
    var w: number = int(this._localW + ScenarioLoader.GridProcessCount / this._h);
    w = w > this._w ? int(int(this._w)) : int(int(w));
    for (var i: number = this._localW; i < w; i++) {
      for (j = 0; j < this._h; j++) {
        this._grid.setNodeWalkAble(i, j, this._configBytes.readByte() == 1 ? Boolean(Boolean(true)) : Boolean(Boolean(false)));
        this._configBytes.readByte();
      }
    }
    this._localW = w;
    if (this._localW < this._w) {
      ++this._loaded;
      ++this._configLoaded;
      this._configProcessState = ScenarioLoader.ConfigEndProcess;
    }
    else {
      this.configProcessComplete();
      this.complete();
    }
  }

  __resDataComplete(event: Event): void {
    var dataLoader: URLLoader = $as(event.currentTarget, URLLoader);
    dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__resDataComplete"));
    var bytes: ByteArray = $as(dataLoader.data, ByteArray);
    var loader: Loader = new Loader();
    loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__resComplete"));
    loader.loadBytes(bytes, new LoaderContext(false, ApplicationDomain.currentDomain));
  }

  __resComplete(event: Event): void {
    event.currentTarget.removeEventListener(Event.COMPLETE, $m(this, "__resComplete"));
    ++this._loaded;
    this.complete();
  }

  complete(): void {
    if (this._loaded >= this._total) {
      this.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE, null));
    }
  }

  get grid(): Grid {
    return this._grid;
  }

  dispose(): void {
    this._grid = null;
    this._objectLoaders = null;
    this._resLoader = null;
    this._configLoader = null;
    this._scene = null;
    this._configBytes = null;
    this._configLoader = null;
  }

  unload(): void {
  }

  get onProcess(): boolean {
    return this._onProcess;
  }

  set onProcess(val: boolean) {
    this._onProcess = false;
  }

  process(rate: number): void {
    rate = +rate;
    if (this._configReady && this._configProcessState == ScenarioLoader.ConfigEndProcess) {
      this.loadConfigData();
    }
  }

}
$class(ScenarioLoader, "littleGame.ScenarioLoader", {
  implements: [IProcessObject],
  fields(this: ScenarioLoader) {
    this._onProcess = false;
    this._loaded = 0;
    this._total = 2;
    this._w ??= 0;
    this._h ??= 0;
    this._localW ??= 0;
    this._localH ??= 0;
    this._configBytes ??= null;
    this._grid ??= null;
    this._resLoader ??= null;
    this._configLoader ??= null;
    this._scene ??= null;
    this._objectLoaders ??= null;
    this._objectLoaded = 0;
    this._configLoaded = 0;
    this._configProcessState = 0;
    this._configReady = false;
  },
  describe: "a:progress:int:readonly;a:grid:littleGame.data::Grid:readonly;a:onProcess:Boolean:readwrite",
});
