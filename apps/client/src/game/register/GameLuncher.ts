// Gerado de `register/GameLuncher.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, Class, trace } from "@ddt/flash/as3";
import { Shape } from "@ddt/flash/display/Shape";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import { Event } from "@ddt/flash/events/Event";
import { RegisterState } from "./RegisterState";
import { TrainLuncher } from "./TrainLuncher";
import type { ModuleLoader } from "../com/pickgliss/loader/ModuleLoader";

export class GameLuncher {
  static _coreLoader: ModuleLoader = null;
  static _startupLoader: any = undefined;
  static shape: Shape = null;
  static SmallLoading: any = undefined;
  static baseURL: string = "";
  static readonly CorePath: string = "2.png";
  static readonly CoreProgress: number = 20;
  static readonly StartProgress: number = 20;
  static _coreIsComplete: boolean = false;
  static _trainComplete: boolean = false;
  static readonly CORE_SETUP_COMPLETE: string = "coreSetupLoadComplete";

  constructor() {
    $init(this);
  }

  static loadCore(): void {
    GameLuncher._coreLoader = LoaderManager.Instance.creatLoader(GameLuncher.baseURL + GameLuncher.CorePath, BaseLoader.MODULE_LOADER);
    GameLuncher._coreLoader.addEventListener(LoaderEvent.COMPLETE, $m(GameLuncher, "__onCoreLoadComplete"));
    LoaderManager.Instance.startLoad(GameLuncher._coreLoader);
  }

  static __onCoreLoadComplete(event: LoaderEvent): void {
    GameLuncher._coreLoader.removeEventListener(LoaderEvent.COMPLETE, $m(GameLuncher, "__onCoreLoadComplete"));
    GameLuncher._coreIsComplete = true;
    GameLuncher._startupLoader = getDefinitionByName("ddt.loader.StartupResourceLoader");
    GameLuncher._startupLoader.Instance.addEventListener(Event.COMPLETE, $m(GameLuncher, "__onStartupComplete"));
    GameLuncher._startupLoader.Instance.addRegisterUIModule();
    if (GameLuncher._trainComplete) {
      GameLuncher.enterGame();
    }
  }

  static __onStartupComplete(event: Event): void {
    GameLuncher._startupLoader.Instance.removeEventListener(Event.COMPLETE, $m(GameLuncher, "__onStartupComplete"));
    GameLuncher.shape.removeEventListener(Event.ENTER_FRAME, $m(GameLuncher, "__updateProgress"));
    GameLuncher.shape = null;
    if (GameLuncher._trainComplete) {
      GameLuncher.SmallLoading.Instance.hide();
    }
  }

  static lunch(): void {
    GameLuncher._trainComplete = true;
    if (GameLuncher._coreLoader.isComplete) {
      GameLuncher.enterGame();
    }
    if (!GameLuncher._coreLoader.isComplete || GameLuncher._startupLoader != null && !GameLuncher._startupLoader.isComplete) {
      GameLuncher.SmallLoading = getDefinitionByName(RegisterState.SmallLoadingDefinition);
      GameLuncher.SmallLoading.Instance.show(true, true);
      GameLuncher.SmallLoading.Instance.progress = 0;
      GameLuncher.shape = new Shape();
      GameLuncher.shape.addEventListener(Event.ENTER_FRAME, $m(GameLuncher, "__updateProgress"));
    }
  }

  static __updateProgress(event: Event): void {
    try {
      GameLuncher.SmallLoading.Instance.progress = GameLuncher._startupLoader.Instance.progress;
      if (Boolean(GameLuncher._startupLoader.isComplete)) {
        GameLuncher.SmallLoading.Instance.hide();
      }
    } catch (e: any) {
      trace(e.message);
    }
  }

  static enterGame(): void {
    var ddtClass: any = $as(getDefinitionByName("ddt.DDT"), "Class");
    var ddt: any = new ddtClass();
    ddt.lunch(RegisterState.config, RegisterState.user, RegisterState.pass, TrainLuncher.EnterGameMode, RegisterState.rid, RegisterState.baiduEnterCode, TrainLuncher.EnterGameMode);
  }

}
$class(GameLuncher, "register.GameLuncher");
