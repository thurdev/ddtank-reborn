// Gerado de `tofflist/TofflistController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { Sprite } from "@ddt/flash/display/Sprite";
import { TofflistView } from "./view/TofflistView";
import { ConsortionModelControl } from "../consortion/ConsortionModelControl";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { Step } from "../trainer/data/Step";
import { TaskManager } from "../ddt/manager/TaskManager";
import { SocketManager } from "../ddt/manager/SocketManager";
import { TofflistModel } from "./TofflistModel";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { StateType } from "../ddt/states/StateType";
import { TofflistListTwoAnalyzer } from "./analyze/TofflistListTwoAnalyzer";
import { TofflistListAnalyzer } from "./analyze/TofflistListAnalyzer";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import type { DisplayObject } from "@ddt/flash/display/DisplayObject";
import type { DataAnalyzer } from "../com/pickgliss/loader/DataAnalyzer";
import type { URLVariables } from "@ddt/flash/net/URLVariables";

export class TofflistController extends BaseStateView {
  declare _container$TofflistController: Sprite;
  declare _view: TofflistView;
  declare _temporaryTofflistListData: string;

  constructor() {
    super();
  }

  init(): void {
    this._container$TofflistController = new Sprite();
    this._view = new TofflistView(this);
    this._container$TofflistController.addChild(this._view);
    this.loadFormData("personalBattleAccumulate", "CelebByDayFightPowerList.xml", "personal");
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    this.init();
    this._view.addEvent();
    ConsortionModelControl.Instance.getConsortionList($m(ConsortionModelControl.Instance, "selfConsortionComplete"), 1, 6, PlayerManager.Instance.Self.ConsortiaName, -1, -1, -1, PlayerManager.Instance.Self.ConsortiaID);
    if (!PlayerManager.Instance.Self.IsWeakGuildFinish(Step.VISIT_TOFF_LIST) && TaskManager.getQuestDataByID(358)) {
      SocketManager.Instance.out.sendQuestCheck(358, 1, 0);
      SocketManager.Instance.out.syncWeakStep(Step.VISIT_TOFF_LIST);
    }
    if (TofflistModel.Instance.rankInfo == null) {
      TofflistModel.Instance.loadRankInfo();
    }
  }

  getView(): DisplayObject {
    return this._container$TofflistController;
  }

  dispose(): void {
    ObjectUtils.disposeObject(this._view);
    this._view = null;
    if (this.parent) {
      this.parent.removeChild(this);
    }
  }

  leaving(param1: BaseStateView): void {
    this.dispose();
    super.leaving(param1);
  }

  getBackType(): string {
    return StateType.MAIN;
  }

  getType(): string {
    return StateType.TOFFLIST;
  }

  loadFormData(param1: string, param2: string, param3: string): void {
    var _loc4_: DataAnalyzer = null;
    this._temporaryTofflistListData = param1;
    if (!TofflistModel.Instance[this._temporaryTofflistListData]) {
      if (param3 == "personal") {
        _loc4_ = new TofflistListTwoAnalyzer($m(this, "__personalResult"));
      }
      else if (param3 == "sociaty") {
        _loc4_ = new TofflistListAnalyzer($m(this, "__sociatyResult"));
      }
      this._loadXml(param2, _loc4_, BaseLoader.COMPRESS_TEXT_LOADER);
    }
    else {
      $dset(TofflistModel.Instance, this._temporaryTofflistListData, TofflistModel.Instance[this._temporaryTofflistListData]);
    }
  }

  __personalResult(param1: TofflistListTwoAnalyzer): void {
    $dset(TofflistModel.Instance, this._temporaryTofflistListData, param1.data);
  }

  __sociatyResult(param1: TofflistListAnalyzer): void {
    $dset(TofflistModel.Instance, this._temporaryTofflistListData, param1.data);
  }

  clearDisplayContent(): void {
    this._view.clearDisplayContent();
  }

  loadList(param1: number): void {
    param1 |= 0;
  }

  _loadXml(param1: string, param2: DataAnalyzer, param3: number, param4: string = ""): void {
    param3 |= 0;
    this._view.rightView.gridBox.orderList.clearList();
    var _loc5_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    var _loc6_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath(param1), param3, _loc5_);
    _loc6_.loadErrorMessage = param4;
    _loc6_.analyzer = param2;
    LoaderManager.Instance.startLoad(_loc6_);
  }

}
$class(TofflistController, "tofflist.TofflistController", {
  fields(this: TofflistController) {
    this._container$TofflistController ??= null;
    this._view ??= null;
    this._temporaryTofflistListData ??= null;
  },
});
