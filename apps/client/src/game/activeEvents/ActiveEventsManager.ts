// Gerado de `activeEvents/ActiveEventsManager.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $init, $m } from "@ddt/flash/as3";
import { ActiveEventsModel } from "./ActiveEventsModel";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { ActiveEventsAnalyzer } from "./analyze/ActiveEventsAnalyzer";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class ActiveEventsManager {
  declare _model: ActiveEventsModel;

  static _instance: ActiveEventsManager = null;

  constructor() {
    $init(this);
    this._model = new ActiveEventsModel();
  }

  static get Instance(): ActiveEventsManager {
    if (ActiveEventsManager._instance == null) {
      ActiveEventsManager._instance = new ActiveEventsManager();
    }
    return ActiveEventsManager._instance;
  }

  setup(): void {
    var _loc1_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("ActiveList.xml"), BaseLoader.COMPRESS_TEXT_LOADER);
    _loc1_.loadErrorMessage = LanguageMgr.GetTranslation("ddt.loader.loadingActivityInformationFailure");
    _loc1_.analyzer = new ActiveEventsAnalyzer($m(this, "setupActiveEventsnfo"));
    _loc1_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc1_);
  }

  setupActiveEventsnfo(param1: ActiveEventsAnalyzer): void {
    this._model.actives = param1.list;
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      if (param1.loader.analyzer.message != null) {
        _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
      }
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("alert"), _loc2_, LanguageMgr.GetTranslation("tank.room.RoomIIView2.affirm"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    LeavePageManager.leaveToLoginPath();
  }

  get model(): ActiveEventsModel {
    return this._model;
  }

}
$class(ActiveEventsManager, "activeEvents.ActiveEventsManager", {
  fields(this: ActiveEventsManager) {
    this._model ??= null;
  },
  describe: "a:model:activeEvents::ActiveEventsModel:readonly",
});
