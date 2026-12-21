// Gerado de `luckStar/LoadingLuckStarUI.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m, int } from "@ddt/flash/as3";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { Event } from "@ddt/flash/events/Event";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { LuckStarManager } from "./manager/LuckStarManager";
import { ModuleLoader } from "../com/pickgliss/loader/ModuleLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { LuckStarRankAnalyzer } from "./model/LuckStarRankAnalyzer";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class LoadingLuckStarUI {
  static _instance: LoadingLuckStarUI = null;

  constructor() {
    $init(this);
  }

  static get Instance(): LoadingLuckStarUI {
    if (LoadingLuckStarUI._instance == null) {
      LoadingLuckStarUI._instance = new LoadingLuckStarUI();
    }
    return LoadingLuckStarUI._instance;
  }

  startLoad(): void {
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "_onLoadingCloseHandle"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onLoadComplete"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.LUCKSTAR);
  }

  __onLoadComplete(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.LUCKSTAR) {
      UIModuleSmallLoading.Instance.hide();
      UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "_onLoadingCloseHandle"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onLoadComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
      this.loadingLuckStarAction();
      LuckStarManager.Instance.openLuckyStarFrame();
    }
  }

  __onProgress(param1: UIModuleEvent): void {
    if (param1.module == UIModuleTypes.LUCKSTAR) {
      UIModuleSmallLoading.Instance.progress = int(param1.loader.progress * 100);
    }
  }

  loadingLuckStarAction(): void {
    if (!ModuleLoader.hasDefinition("luckyStar.view.maxAwardAction")) {
      LoaderManager.Instance.creatAndStartLoad(PathManager.getUIPath() + "/swf/luckstaraction.swf", BaseLoader.MODULE_LOADER);
    }
  }

  _onLoadingCloseHandle(param1: Event): void {
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "_onLoadingCloseHandle"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onLoadComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_PROGRESS, $m(this, "__onProgress"));
    UIModuleSmallLoading.Instance.hide();
  }

  RequestActivityRank(): void {
    LoaderManager.Instance.startLoad(this.createRequestLuckyStarActivityRank());
  }

  createRequestLuckyStarActivityRank(): BaseLoader {
    var _loc1_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    var _loc2_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("LuckStarActivityRank.ashx"), BaseLoader.REQUEST_LOADER, _loc1_);
    _loc2_.loadErrorMessage = "Falha ao carregar a Estrela da Sorte!";
    _loc2_.analyzer = new LuckStarRankAnalyzer($m(LuckStarManager.Instance, "updateLuckyStarRank"));
    _loc2_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    return _loc2_;
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      if (param1.loader.analyzer.message != null) {
        _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
      }
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), _loc2_, "Confirmar");
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
  }

}
$class(LoadingLuckStarUI, "luckStar.LoadingLuckStarUI");
