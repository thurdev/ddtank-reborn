// Gerado de `login/LoginStateView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $m, int } from "@ddt/flash/as3";
import { BaseStateView } from "../ddt/states/BaseStateView";
import { PlayerManager } from "../ddt/manager/PlayerManager";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { CrytoUtils } from "../ddt/utils/CrytoUtils";
import { RequestVairableCreater } from "../ddt/utils/RequestVairableCreater";
import { Version } from "../ddt/Version";
import { PathManager } from "../ddt/manager/PathManager";
import { LoaderManager } from "../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "../com/pickgliss/loader/LoaderEvent";
import { LoginAnalyzer } from "../ddt/data/analyze/LoginAnalyzer";
import { LeavePageManager } from "../ddt/manager/LeavePageManager";
import { AlertManager } from "../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../com/pickgliss/events/FrameEvent";
import { ObjectUtils } from "../com/pickgliss/utils/ObjectUtils";
import { ShowCharacterLoader } from "../ddt/view/character/ShowCharacterLoader";
import { LayerFactory } from "../ddt/view/character/LayerFactory";
import { BaseLightLayer } from "../ddt/view/character/BaseLightLayer";
import { SinpleLightLayer } from "../ddt/view/character/SinpleLightLayer";
import { WeakGuildManager } from "../trainer/controller/WeakGuildManager";
import { Step } from "../trainer/data/Step";
import { StartupResourceLoader } from "../ddt/loader/StartupResourceLoader";
import { ServerManager } from "../ddt/manager/ServerManager";
import { Event } from "@ddt/flash/events/Event";
import { StateType } from "../ddt/states/StateType";
import { SelectListManager } from "../ddt/manager/SelectListManager";
import { LoaderSavingManager } from "../com/pickgliss/loader/LoaderSavingManager";
import { MessageTipManager } from "../ddt/manager/MessageTipManager";
import { UIModuleLoader } from "../com/pickgliss/loader/UIModuleLoader";
import { UIModuleEvent } from "../com/pickgliss/events/UIModuleEvent";
import { UIModuleTypes } from "../ddt/data/UIModuleTypes";
import { UIModuleSmallLoading } from "../ddt/view/UIModuleSmallLoading";
import { ChooseRoleFrame } from "./view/ChooseRoleFrame";
import { ComponentFactory } from "../com/pickgliss/ui/ComponentFactory";
import { LayerManager } from "../com/pickgliss/ui/LayerManager";
import type { RequestLoader } from "../com/pickgliss/loader/RequestLoader";
import type { AccountInfo } from "../ddt/data/AccountInfo";
import type { URLVariables } from "@ddt/flash/net/URLVariables";
import type { BaseAlerFrame } from "../com/pickgliss/ui/controls/alert/BaseAlerFrame";
import type { ILayer } from "../ddt/view/character/ILayer";

export class LoginStateView extends BaseStateView {
  static w: string = "abcdefghijklmnopqrstuvwxyz";

  constructor() {
    super();
  }

  static creatLoginLoader(param1: string, param2: Function): RequestLoader {
    var _loc3_: AccountInfo = PlayerManager.Instance.Account;
    var _loc4_: Date = new Date();
    var _loc5_: ByteArray = new ByteArray();
    _loc5_.writeShort(_loc4_.fullYearUTC);
    _loc5_.writeByte(_loc4_.monthUTC + 1);
    _loc5_.writeByte(_loc4_.dateUTC);
    _loc5_.writeByte(_loc4_.hoursUTC);
    _loc5_.writeByte(_loc4_.minutesUTC);
    _loc5_.writeByte(_loc4_.secondsUTC);
    var _loc6_: string = "";
    var _loc7_: number = 0;
    while (_loc7_ < 6) {
      _loc6_ += LoginStateView.w.charAt(int(Math.random() * 26));
      _loc7_++;
    }
    _loc5_.writeUTFBytes(_loc3_.Account + "," + _loc3_.Password + "," + _loc6_ + "," + param1);
    var _loc8_: string = CrytoUtils.rsaEncry4(_loc3_.Key, _loc5_);
    var _loc9_: URLVariables = RequestVairableCreater.creatWidthKey(false);
    $dset(_loc9_, "p", _loc8_);
    $dset(_loc9_, "v", Version.Build);
    $dset(_loc9_, "site", PathManager.solveConfigSite());
    $dset(_loc9_, "rid", PlayerManager.Instance.Self.rid);
    var _loc10_: RequestLoader = LoaderManager.Instance.creatLoader(PathManager.solveRequestPath("Login.ashx"), BaseLoader.REQUEST_LOADER, _loc9_);
    _loc10_.addEventListener(LoaderEvent.LOAD_ERROR, $m(LoginStateView, "__onLoadLoginError"));
    var _loc11_: LoginAnalyzer = new LoginAnalyzer(param2);
    _loc11_.tempPassword = _loc6_;
    _loc10_.analyzer = _loc11_;
    return _loc10_;
  }

  static __onLoadLoginError(param1: LoaderEvent): void {
    LeavePageManager.leaveToLoginPurely();
    var _loc2_: string = param1.loader.loadErrorMessage;
    if (param1.loader.analyzer) {
      _loc2_ = (param1.loader.loadErrorMessage == null ? "" : param1.loader.loadErrorMessage + "\n") + param1.loader.analyzer.message;
    }
    var _loc3_: BaseAlerFrame = AlertManager.Instance.simpleAlert("Alerta：", _loc2_, "Confirmar");
    _loc3_.addEventListener(FrameEvent.RESPONSE, $m(LoginStateView, "__onAlertResponse"));
  }

  static __onAlertResponse(param1: FrameEvent): void {
    param1.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(LoginStateView, "__onAlertResponse"));
    ObjectUtils.disposeObject(param1.currentTarget);
    LeavePageManager.leaveToLoginPath();
  }

  static onLoginComplete(param1: LoginAnalyzer): void {
    var _loc2_: ShowCharacterLoader = new ShowCharacterLoader(PlayerManager.Instance.Self);
    _loc2_.needMultiFrames = false;
    _loc2_.setFactory(LayerFactory.instance);
    _loc2_.load($m(LoginStateView, "onPreLoadComplete"));
    var _loc3_: BaseLightLayer = new BaseLightLayer(PlayerManager.Instance.Self.Nimbus);
    _loc3_.load($m(LoginStateView, "onLayerComplete"));
    var _loc4_: SinpleLightLayer = new SinpleLightLayer(PlayerManager.Instance.Self.Nimbus);
    _loc4_.load($m(LoginStateView, "onLayerComplete"));
    if (WeakGuildManager.Instance.switchUserGuide && !PlayerManager.Instance.Self.IsWeakGuildFinish(Step.OLD_PLAYER)) {
      StartupResourceLoader.Instance.addEventListener(StartupResourceLoader.USER_GUILD_RESOURCE_COMPLETE, $m(LoginStateView, "onUserGuildResourceComplete"));
      StartupResourceLoader.Instance.addUserGuildResource();
    }
    else if (ServerManager.Instance.canAutoLogin()) {
      ServerManager.Instance.connentCurrentServer();
    }
    else {
      StartupResourceLoader.Instance.finishLoadingProgress();
    }
  }

  static onUserGuildResourceComplete(param1: Event): void {
    StartupResourceLoader.Instance.removeEventListener(StartupResourceLoader.USER_GUILD_RESOURCE_COMPLETE, $m(LoginStateView, "onUserGuildResourceComplete"));
    if (ServerManager.Instance.canAutoLogin()) {
      ServerManager.Instance.connentCurrentServer();
    }
    else {
      StartupResourceLoader.Instance.finishLoadingProgress();
    }
  }

  static onLayerComplete(param1: ILayer): void {
    param1.dispose();
  }

  static onPreLoadComplete(param1: ShowCharacterLoader): void {
    param1.destory();
  }

  getType(): string {
    return StateType.LOGIN;
  }

  enter(param1: BaseStateView, param2: any = null): void {
    if (SelectListManager.Instance.mustShowSelectWindow) {
      this.loadLoginRes();
    }
    else {
      this.loginCurrentRole();
    }
  }

  __onShareAlertResponse(param1: FrameEvent): void {
    LoaderSavingManager.loadFilesInLocal();
    if (LoaderSavingManager.ReadShareError) {
      MessageTipManager.getInstance().show("Limpe o cache e faça login novamente");
    }
    else {
      LeavePageManager.leaveToLoginPath();
    }
  }

  loadLoginRes(): void {
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onLoginResComplete"));
    UIModuleLoader.Instance.addEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onLoginResError"));
    UIModuleLoader.Instance.addUIModuleImp(UIModuleTypes.LOGIN);
    UIModuleSmallLoading.Instance.progress = 0;
    UIModuleSmallLoading.Instance.show();
    UIModuleSmallLoading.Instance.addEventListener(Event.CLOSE, $m(this, "__onClose"));
  }

  __onClose(param1: Event): void {
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onLoginResComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onLoginResError"));
    UIModuleSmallLoading.Instance.hide();
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
  }

  __onLoginResComplete(param1: UIModuleEvent): void {
    var _loc2_: ChooseRoleFrame = null;
    if (param1.module == UIModuleTypes.LOGIN) {
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onLoginResComplete"));
      UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onLoginResError"));
      UIModuleSmallLoading.Instance.hide();
      _loc2_ = ComponentFactory.Instance.creatComponentByStylename("ChooseRoleFrame");
      _loc2_.addEventListener(Event.COMPLETE, $m(this, "__onChooseRoleComplete"));
      LayerManager.Instance.addToLayer(_loc2_, LayerManager.STAGE_TOP_LAYER, true, LayerManager.ALPHA_BLOCKGOUND);
    }
  }

  __onLoginResError(param1: UIModuleEvent): void {
    UIModuleSmallLoading.Instance.removeEventListener(Event.CLOSE, $m(this, "__onClose"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_COMPLETE, $m(this, "__onLoginResComplete"));
    UIModuleLoader.Instance.removeEventListener(UIModuleEvent.UI_MODULE_ERROR, $m(this, "__onLoginResError"));
  }

  loginCurrentRole(): void {
    var _loc1_: RequestLoader = LoginStateView.creatLoginLoader(SelectListManager.Instance.currentLoginRole.NickName, $m(LoginStateView, "onLoginComplete"));
    LoaderManager.Instance.startLoad(_loc1_);
  }

  __onChooseRoleComplete(param1: Event): void {
    var _loc2_: ChooseRoleFrame = $as(param1.currentTarget, ChooseRoleFrame);
    _loc2_.removeEventListener(Event.COMPLETE, $m(this, "__onChooseRoleComplete"));
    _loc2_.dispose();
    this.loginCurrentRole();
  }

}
$class(LoginStateView, "login.LoginStateView");
