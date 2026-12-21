// Gerado de `civil/CivilController.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $m } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { CivilModel } from "./CivilModel";
import { CivilView } from "./view/CivilView";
import { SocketManager } from "../ddt/manager/SocketManager";
import { MainToolBar } from "../ddt/view/MainToolBar";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { CityWideManager } from "../cityWide/CityWideManager";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { PathManager } from "../ddt/manager/PathManager";
import { LanguageMgr } from "../ddt/manager/LanguageMgr";
import { CivilMemberListAnalyze } from "../ddt/data/analyze/CivilMemberListAnalyze";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import { StateType } from "../ddt/states/StateType";
import type { CivilRegisterFrame } from "./view/CivilRegisterFrame";
import type { CivilPlayerInfo } from "../ddt/data/player/CivilPlayerInfo";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class CivilController extends BaseStateView {
  declare _model: CivilModel;
  declare _view: CivilView;
  declare _register: CivilRegisterFrame;

  constructor() {
    super();
  }

  prepare(): void {
    super.prepare();
  }

  enter(param1: BaseStateView, param2: any = null): void {
    super.enter(param1, param2);
    SocketManager.Instance.out.sendCurrentState(1);
    this.init(param2);
    MainToolBar.Instance.show();
  }

  init(param1: boolean = true): void {
    this._model = new CivilModel(param1);
    this.loadCivilMemberList(1, !PlayerManager.Instance.Self.Sex);
    this._model.sex = !PlayerManager.Instance.Self.Sex;
    this._view = new CivilView(this, this._model);
    this.addChild(this._view);
    CityWideManager.Instance.toSendOpenCityWide();
  }

  dispose(): void {
    this._model.dispose();
    this._model = null;
    ObjectUtils.disposeObject(this._view);
    this._view = null;
    if (this._register) {
      this._register.removeEventListener(Event.COMPLETE, $m(this, "__onRegisterComplete"));
      this._register.dispose();
      this._register = null;
    }
  }

  Register(): void {
    this._register = ComponentFactory.Instance.creatComponentByStylename("civil.register.CivilRegisterFrame");
    this._register.model = this._model;
    this._register.addEventListener(Event.COMPLETE, $m(this, "__onRegisterComplete"));
    LayerManager.Instance.addToLayer(this._register, LayerManager.GAME_DYNAMIC_LAYER, true, LayerManager.BLCAK_BLOCKGOUND);
  }

  __onRegisterComplete(param1: Event): void {
    this._register.removeEventListener(Event.COMPLETE, $m(this, "__onRegisterComplete"));
    ObjectUtils.disposeObject(this._register);
    this._register = null;
  }

  get currentcivilInfo(): CivilPlayerInfo {
    if (this._model) {
      return this._model.currentcivilItemInfo;
    }
    return null;
  }

  set currentcivilInfo(param1: CivilPlayerInfo) {
    if (this._model) {
      this._model.currentcivilItemInfo = param1;
    }
  }

  upLeftView(param1: CivilPlayerInfo): void {
    if (this._model) {
      this._model.currentcivilItemInfo = param1;
    }
  }

  loadCivilMemberList(param1: number = 0, param2: boolean = true, param3: string = ""): void {
    param1 |= 0;
    var _loc4_: URLVariables = RequestVairableCreater.creatWidthKey(true);
    $dset(_loc4_, "page", param1);
    $dset(_loc4_, "name", param3);
    $dset(_loc4_, "sex", param2);
    var _loc5_: BaseLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("MarryInfoPageList.ashx"), BaseLoader.REQUEST_LOADER, _loc4_);
    _loc5_.loadErrorMessage = LanguageMgr.GetTranslation("civil.frame.CivilRegisterFrame.infoError");
    _loc5_.analyzer = new CivilMemberListAnalyze($m(this, "__loadCivilMemberList"));
    _loc5_.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    LoaderManager.Instance.startLoad(_loc5_);
  }

  __onLoadError(param1: LoaderEvent): void {
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      _loc2_ = param1.loader.loadErrorMessage + "\n" + param1.loader.analyzer.message;
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert(LanguageMgr.GetTranslation("aler"), param1.loader.loadErrorMessage, LanguageMgr.GetTranslation("tank.view.bagII.baglocked.sure"));
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
  }

  __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.addEventListener(FrameEvent.RESPONSE, $m(this, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    LeavePageManager.leaveToLoginPath();
  }

  __loadCivilMemberList(param1: CivilMemberListAnalyze): void {
    if (this._model) {
      if (this._model.TotalPage != param1._totalPage) {
        this._model.TotalPage = param1._totalPage;
      }
      this._model.civilPlayers = param1.civilMemberList;
    }
  }

  leaving(param1: BaseStateView): void {
    MainToolBar.Instance.hide();
    super.leaving(param1);
    this.dispose();
  }

  getType(): string {
    return StateType.CIVIL;
  }

  getBackType(): string {
    return StateType.MAIN;
  }

}
$class(CivilController, "civil.CivilController", {
  fields(this: CivilController) {
    this._model ??= null;
    this._view ??= null;
    this._register ??= null;
  },
  describe: "a:currentcivilInfo:ddt.data.player::CivilPlayerInfo:readwrite",
});
