// Gerado de `littleGame/LittleGameLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, $pre, int } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { IProcessObject } from "../ddt/interfaces/IProcessObject";
import { ScenarioLoader } from "./ScenarioLoader";
import { MonsterLoader } from "./MonsterLoader";
import { ProcessManager } from "../ddt/manager/ProcessManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import type { Scenario } from "./model/Scenario";
import type { Grid } from "./data/Grid";

export class LittleGameLoader extends EventDispatcher {
  declare _game: Scenario;
  declare _loaded: number;
  declare _total: number;
  declare _scenarioLoader: ScenarioLoader;
  declare _monsterLoader: MonsterLoader;
  declare _onProcess: boolean;

  constructor(game: Scenario) {
    var $pre__game: Scenario = null;
    $pre__game = game;
    super(...$pre(new.target, { "_game": $pre__game }, []) as []);
    $init(this);
  }

  dispose(): void {
    ProcessManager.Instance.removeObject(this);
    ObjectUtils.disposeObject(this._scenarioLoader);
    this._scenarioLoader = null;
    ObjectUtils.disposeObject(this._monsterLoader);
    this._monsterLoader = null;
  }

  shutdown(): void {
    ProcessManager.Instance.removeObject(this);
    this._scenarioLoader.shutdown();
    this._monsterLoader.shutdown();
  }

  startup(): void {
    this._scenarioLoader = new ScenarioLoader(this._game);
    this._scenarioLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioComplete"));
    this._scenarioLoader.startup();
    this._monsterLoader = new MonsterLoader(this._game.monsters.split(","));
    this._monsterLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__monsterComplete"));
    this._monsterLoader.startup();
    ProcessManager.Instance.addObject(this);
  }

  __monsterComplete(event: LoaderEvent): void {
    this._monsterLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__monsterComplete"));
    ++this._loaded;
    this.complete();
  }

  __scenarioComplete(event: LoaderEvent): void {
    this._scenarioLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__scenarioComplete"));
    ++this._loaded;
    this.complete();
  }

  get grid(): Grid {
    return this._scenarioLoader.grid;
  }

  get progress(): number {
    return int(this._scenarioLoader.progress / this._total + this._monsterLoader.progress / this._total);
  }

  complete(): void {
    if (this._loaded >= this._total) {
      this.shutdown();
      this.dispatchEvent(new LoaderEvent(LoaderEvent.COMPLETE, null));
    }
  }

  get onProcess(): boolean {
    return this._onProcess;
  }

  set onProcess(val: boolean) {
    this._onProcess = val;
  }

  process(rate: number): void {
    rate = +rate;
    this.dispatchEvent(new LoaderEvent(LoaderEvent.PROGRESS, null));
  }

  unload(): void {
    this._monsterLoader.unload();
    this._scenarioLoader.unload();
  }

}
$class(LittleGameLoader, "littleGame.LittleGameLoader", {
  implements: [IProcessObject],
  fields(this: LittleGameLoader) {
    this._game ??= null;
    this._loaded = 0;
    this._total = 2;
    this._scenarioLoader ??= null;
    this._monsterLoader ??= null;
    this._onProcess ??= false;
  },
  describe: "a:grid:littleGame.data::Grid:readonly;a:progress:int:readonly;a:onProcess:Boolean:readwrite",
});
