// Gerado de `NormalLuncher.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, XML, int, trace } from "@ddt/flash/as3";
import { MainLoading } from "./loading/MainLoading";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import { LayerManager } from "./com/pickgliss/ui/LayerManager";
import { LoaderManager } from "./com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "./com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "./com/pickgliss/loader/LoaderEvent";
import { StageReferance } from "./com/pickgliss/toplevel/StageReferance";
import { Event } from "@ddt/flash/events/Event";
import { MouseEvent } from "@ddt/flash/events/MouseEvent";
import { LoaderSavingManager } from "./com/pickgliss/loader/LoaderSavingManager";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { ClassUtils } from "./com/pickgliss/utils/ClassUtils";
import type { ModuleLoader } from "./com/pickgliss/loader/ModuleLoader";

export class NormalLuncher {
  declare CorePath: string;
  declare _config: XML;
  declare _user: string;
  declare _pass: string;
  declare _rid: string;
  declare _baiduEnterCode: string;
  declare _minGrade: number;
  declare _startupLoader: any;
  declare smallLoading: any;
  declare _coreLoader: ModuleLoader;
  declare _mainLoading: MainLoading;

  static readonly DDT_CLASS_PATH: string = "ddt.DDT";
  static readonly StartupLoaderClass: string = "ddt.loader.StartupResourceLoader";
  static readonly START_PROGRESS_VALUE: number = 20;
  static readonly CORE_PROGRESS_VALUE: number = 20;

  constructor() {
    $init(this);
  }

  lunch(config: XML, user: string, pass: string, rid: string, $baiduEnterCode: string): void {
    this._config = config;
    this.CorePath = config.child("FLASHSITE").attribute("value") + "2.png";
    this._user = user;
    this._pass = pass;
    this._rid = rid;
    this._baiduEnterCode = $baiduEnterCode;
    this.smallLoading = getDefinitionByName("SmallLoading");
    this.smallLoading.Instance.setup(LayerManager.Instance.getLayerByType(LayerManager.STAGE_DYANMIC_LAYER));
    this.loadCore();
  }

  loadCore(): void {
    this._mainLoading = new MainLoading();
    LayerManager.Instance.addToLayer(this._mainLoading, LayerManager.STAGE_DYANMIC_LAYER);
    this._coreLoader = LoaderManager.Instance.creatLoader(this.CorePath, BaseLoader.MODULE_LOADER);
    this._coreLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onloadCoreComplete"));
    LoaderManager.Instance.startLoad(this._coreLoader);
    StageReferance.stage.addEventListener(Event.ENTER_FRAME, $m(this, "__onLoadingProgress"));
    getDefinitionByName("Loading").sendTo360Agent(this._config, this._user, 2);
  }

  __onClearCacheClicked(e: MouseEvent): void {
    this.reset();
    this._mainLoading.clearCacheBtn.removeEventListener(MouseEvent.CLICK, $m(this, "__onClearCacheClicked"));
  }

  reset(): void {
    var _site: string = null;
    var url: string = null;
    try {
      LoaderSavingManager.clearAllCache();
    } catch (e: any) {
    }
    _site = "";
    if (Boolean(StageReferance.stage.loaderInfo.parameters["site"])) {
      _site = StageReferance.stage.loaderInfo.parameters["site"];
    }
    url = String(this._config.child("LOGIN_PATH").attribute("value")).replace("{user}", this._user);
    url = url.replace("{site}", _site);
    try {
      ExternalInterface.call("toLocation", url, "Cache do jogo limpo.");
    } catch (e: any) {
      trace(e.message);
    }
  }

  __onLoadingProgress(event: Event): void {
    if (this._coreLoader.isLoading) {
      this._mainLoading.progress = int(NormalLuncher.START_PROGRESS_VALUE + NormalLuncher.CORE_PROGRESS_VALUE * this._coreLoader.progress);
    }
    else if (this._coreLoader.isComplete) {
      this._mainLoading.progress = int(this._startupLoader.Instance.progress);
    }
  }

  __onLoadingHideComplete(event: Event): void {
    this._mainLoading.removeEventListener(Event.COMPLETE, $m(this, "__onLoadingHideComplete"));
    this._mainLoading.show();
  }

  __onloadCoreComplete(event: LoaderEvent): void {
    event.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onloadCoreComplete"));
    var ddtInstance: any = ClassUtils.CreatInstance(NormalLuncher.DDT_CLASS_PATH);
    this._startupLoader = getDefinitionByName(NormalLuncher.StartupLoaderClass);
    this._startupLoader.Instance.addEventListener(Event.COMPLETE, $m(this, "__onStartupComplete"));
    ddtInstance.lunch(this._config, this._user, this._pass, 2, this._rid, this._baiduEnterCode);
  }

  __onStartupComplete(event: Event): void {
    this._startupLoader.Instance.removeEventListener(Event.COMPLETE, $m(this, "__onStartupComplete"));
    this._mainLoading.addEventListener(Event.COMPLETE, $m(this, "__onLoadingHideComplete"));
    this._mainLoading.hide();
  }

}
$class(NormalLuncher, "NormalLuncher", {
  fields(this: NormalLuncher) {
    this.CorePath = "2.png";
    this._config ??= null;
    this._user ??= null;
    this._pass ??= null;
    this._rid ??= null;
    this._baiduEnterCode ??= null;
    this._minGrade ??= 0;
    this._startupLoader ??= undefined;
    this.smallLoading ??= undefined;
    this._coreLoader ??= null;
    this._mainLoading ??= null;
  },
});
