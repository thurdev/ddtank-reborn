// Gerado de `register/view/MainFigureView.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $dset, $init, $m, Class, XML, int } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { Disposeable } from "../../com/pickgliss/ui/core/Disposeable";
import { TrainLuncher } from "../TrainLuncher";
import { Loader } from "@ddt/flash/display/Loader";
import { RegisterState } from "../RegisterState";
import { ObjectUtils } from "../../com/pickgliss/utils/ObjectUtils";
import { Event } from "@ddt/flash/events/Event";
import { LoaderEvent } from "../../com/pickgliss/loader/LoaderEvent";
import { setTimeout, getDefinitionByName } from "@ddt/flash/utils/functions";
import { ErrorEvent } from "@ddt/flash/events/ErrorEvent";
import { RegisterEvent } from "../event/RegisterEvent";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import { LayerManager } from "../../com/pickgliss/ui/LayerManager";
import { ComponentFactory } from "../../com/pickgliss/ui/ComponentFactory";
import { UIModuleLoader } from "../../com/pickgliss/loader/UIModuleLoader";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { LoaderManager } from "../../com/pickgliss/loader/LoaderManager";
import { BaseLoader } from "../../com/pickgliss/loader/BaseLoader";
import { RSAKey } from "../../com/hurlant/crypto/rsa/RSAKey";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { AlertManager } from "../../com/pickgliss/ui/AlertManager";
import { FrameEvent } from "../../com/pickgliss/events/FrameEvent";
import { navigateToURL } from "@ddt/flash/net/functions";
import { Base64 } from "../../com/hurlant/util/Base64";
import { BigInteger } from "../../com/hurlant/math/BigInteger";
import { MD5 } from "../../com/pickgliss/utils/MD5";
import type { CharactorMovieView } from "./CharactorMovieView";
import type { RegisterView } from "./RegisterView";
import type { RequestLoader } from "../../com/pickgliss/loader/RequestLoader";
import type { BaseAlerFrame } from "../../com/pickgliss/ui/controls/alert/BaseAlerFrame";

export class MainFigureView extends Sprite {
  declare _progress: number;
  declare train: TrainLuncher;
  declare _agentId: number;
  declare _charactorView: CharactorMovieView;
  declare _checkNicknameComplete: boolean;
  declare _mainLoading: any;
  declare _registerView: RegisterView;
  declare _startupLoader: any;
  declare _zoneName: string;
  declare SmallLoading: any;
  declare site: string;
  declare loader: Loader;
  declare _creatLoginComplete: boolean;
  declare _creatCharacterComplete: boolean;

  static readonly Version: number = 2612558;
  static RegisterNickname: string = "";
  static baseURL: string = "";

  constructor($baseURL: string) {
    super();
    $init(this);
    MainFigureView.baseURL = $baseURL;
    this.train.startLoad(RegisterState.config);
    this.initView();
    this.loadServerList();
    this.addEvent();
  }

  dispose(): void {
    this.removeEvent();
    this._startupLoader = null;
    if (Boolean(this._registerView)) {
      ObjectUtils.disposeObject(this._registerView);
    }
    this._registerView = null;
    if (Boolean(this._charactorView)) {
      ObjectUtils.disposeObject(this._charactorView);
    }
    this._charactorView = null;
    if (Boolean(this.parent)) {
      this.parent.removeChild(this);
    }
  }

  __chageSex(evt: Event): void {
    RegisterState.SelectedSex = this._registerView.sex;
  }

  __checkNickname(evt: Event): void {
    this.loadCheckNickname($m(this, "__onCheckNicknameComplete"));
  }

  __enterGame(evt: Event): void {
    this.loadCheckNickname($m(this, "__onEnterGameCheckNicknameComplete"));
  }

  __newenterGame(evt: Event): void {
    TrainLuncher.EnterGameMode = 1;
    this.loadCheckNickname($m(this, "__onEnterGameCheckNicknameComplete"));
  }

  __oldenterGame(evt: Event): void {
    TrainLuncher.EnterGameMode = 2;
    this.loadCheckNickname($m(this, "__onEnterGameCheckNicknameComplete"));
  }

  __mainLoadingHideComplete(event: Event): void {
    this.dispose();
    this._mainLoading.removeEventListener(Event.COMPLETE, $m(this, "__mainLoadingHideComplete"));
    this._mainLoading.show();
  }

  __onAddToStage(evt: Event): void {
    this._registerView.setFocus();
    this.site = Boolean(this.stage.loaderInfo.parameters["site"]) ? this.stage.loaderInfo.parameters["site"] : "";
  }

  __onCheckNicknameComplete(event: LoaderEvent): void {
    if (!this._registerView) {
      return;
    }
    var xml: XML = new XML(event.loader.content);
    if (String(xml.attribute("value")) == "true") {
      this._checkNicknameComplete = true;
      this._registerView.niccknameAvailable = true;
      this._registerView.chknameMsg = String(xml.attribute("message"));
    }
    else {
      this._registerView.niccknameAvailable = false;
      this._registerView.chknameMsg = String(xml.attribute("message"));
    }
  }

  __onEnterGameCheckNicknameComplete(event: LoaderEvent): void {
    event.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onEnterGameCheckNicknameComplete"));
    event.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onCheckNicknameComplete"));
    event.loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadCheckNickError"));
    var xml: XML = new XML(event.loader.content);
    if (String(xml.attribute("value")) == "true") {
      this._checkNicknameComplete = true;
      this._registerView.niccknameAvailable = true;
      this.creatLogin();
      setTimeout($m(this, "creatCharacter"), 500);
    }
    else {
      this._checkNicknameComplete = false;
      this._registerView.niccknameAvailable = false;
    }
    this._registerView.chknameMsg = String(xml.attribute("message"));
  }

  __onLoadCheckNickError(event: LoaderEvent): void {
    event.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onCheckNicknameComplete"));
    event.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onEnterGameCheckNicknameComplete"));
    event.loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadCheckNickError"));
    throw new ErrorEvent("加载失败", false, false, "加载昵称检查失败\n" + event.loader.url);
  }

  __onLoadServerListComplete(event: LoaderEvent): void {
    event.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadServerListComplete"));
    event.loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onServerListLoadError"));
    var result: XML = new XML(event.loader.content);
    this._agentId = int(result.attribute("agentId"));
    this._zoneName = String(result.attribute("AreaName"));
  }

  __onServerListLoadError(event: LoaderEvent): void {
    event.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadServerListComplete"));
    event.loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onServerListLoadError"));
    throw new ErrorEvent("加载失败", false, false, "加载服务器列表失败\n" + event.loader.url);
  }

  __onStartupComplete(event: Event): void {
    this.removeEventListener(Event.ENTER_FRAME, $m(this, "__updateProgress"));
    this._startupLoader.Instance.removeEventListener(Event.COMPLETE, $m(this, "__onStartupComplete"));
    this._mainLoading.addEventListener(Event.COMPLETE, $m(this, "__mainLoadingHideComplete"));
    this._mainLoading.hide();
  }

  __updateProgress(event: Event): void {
    if (Boolean(this._startupLoader)) {
      this._mainLoading.progress = this._startupLoader.Instance.progress;
    }
  }

  addEvent(): void {
    this._registerView.addEventListener(RegisterEvent.ChageSex, $m(this, "__chageSex"));
    this._registerView.addEventListener(RegisterEvent.CheckNickName, $m(this, "__checkNickname"));
    this._registerView.addEventListener(RegisterEvent.EnterGame, $m(this, "__enterGame"));
    this._registerView.addEventListener(RegisterEvent.NewEnterGame, $m(this, "__newenterGame"));
    this._registerView.addEventListener(RegisterEvent.OldEnterGame, $m(this, "__oldenterGame"));
    this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "__onAddToStage"));
  }

  addMainLoading(): void {
    var loadingClass: any = null;
    if (ApplicationDomain.currentDomain.hasDefinition("loading.MainLoading")) {
      loadingClass = $as(getDefinitionByName("loading.MainLoading"), "Class");
      this._mainLoading = new loadingClass();
      LayerManager.Instance.addToLayer(this._mainLoading, LayerManager.STAGE_DYANMIC_LAYER);
      this.addEventListener(Event.ENTER_FRAME, $m(this, "__updateProgress"));
    }
    else {
      this.loadMainLoadingAsset();
    }
  }

  loadMainLoadingAsset(): void {
    if (Boolean(this.loader)) {
      this.loader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "onComplete"));
    }
  }

  onComplete(evt: Event): void {
    evt.target.removeEventListener(Event.COMPLETE, $m(this, "onComplete"));
    this.addMainLoading();
  }

  drawLayer(): void {
  }

  enterGame(): void {
    var ddtClass: any = $as(getDefinitionByName("ddt.DDT"), "Class");
    var ddt: any = new ddtClass();
    ddt.lunch(RegisterState.config, RegisterState.user, RegisterState.pass, 1, RegisterState.rid, RegisterState.baiduEnterCode);
    getDefinitionByName("Loading").sendTo360Agent(RegisterState.config, RegisterState.user, 3);
  }

  initView(): void {
    this._registerView = ComponentFactory.Instance.creatCustomObject("register.view.RegisterView");
    this.addChild(this._registerView);
    if (!RegisterState.TrainerStandalone) {
      this.loader = new Loader();
      this.loader.load(new URLRequest(UIModuleLoader.Instance.baseUrl + "DDT_Loading.swf?rnd=" + Math.random()), new LoaderContext(false, ApplicationDomain.currentDomain));
    }
  }

  loadCheckNickname(callBack: Function): void {
    var args: URLVariables = new URLVariables();
    $dset(args, "NickName", RegisterState.Nickname = this._registerView.nickname);
    $dset(args, "rnd", Math.random());
    args["enterMode"];
    var loader: RequestLoader = LoaderManager.Instance.creatLoader(RegisterState.RequestPath + "NickNameCheck.ashx", BaseLoader.REQUEST_LOADER, args);
    loader.addEventListener(LoaderEvent.COMPLETE, callBack);
    loader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadCheckNickError"));
    LoaderManager.Instance.startLoad(loader);
  }

  creatLogin(): void {
    var w: string = "abcdefghijklmnopqrstuvwxyz";
    var m1: string = "zRSdzFcnZjOCxDMkWUbuRgiOZIQlk7frZMhElQ0a7VqZI9VgU3+lwo0ghZLU3Gg63kOY2UyJ5vFpQdwJUQydsF337ZAUJz4rwGRt/MNL70wm71nGfmdPv4ING+DyJ3ZxFawwE1zSMjMOqQtY4IV8his/HlgXuUfIHVDK87nMNLc=";
    var m2: string = "AQAB";
    var key: RSAKey = this.generateRsaKey(m1, m2);
    var date: Date = new Date();
    var temp: ByteArray = new ByteArray();
    temp.writeShort(date.fullYearUTC);
    temp.writeByte(date.monthUTC + 1);
    temp.writeByte(date.dateUTC);
    temp.writeByte(date.hoursUTC);
    temp.writeByte(date.minutesUTC);
    temp.writeByte(date.secondsUTC);
    var tempPassword: string = "";
    for (var i: number = 0; i < 6; i++) {
      tempPassword += w.charAt(int(Math.random() * 26));
    }
    var u: string = RegisterState.user;
    var pass: string = RegisterState.pass;
    temp.writeUTFBytes(RegisterState.user + "," + RegisterState.pass + "," + tempPassword + "," + "");
    var p: string = this.rsaEncry4(key, temp);
    var variables: URLVariables = this.creatWidthKey(false);
    $dset(variables, "p", p);
    $dset(variables, "v", MainFigureView.Version);
    $dset(variables, "site", this.site);
    $dset(variables, "rid", RegisterState.rid);
    var loader: RequestLoader = LoaderManager.Instance.creatLoader(RegisterState.RequestPath + "Login.ashx", BaseLoader.REQUEST_LOADER, variables);
    loader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadLoginError"));
    loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadLoginComplete"));
    LoaderManager.Instance.startLoad(loader);
    RegisterState.pass = tempPassword;
  }

  creatCharacter(): void {
    var args: URLVariables = this.creatWidthKey(true);
    $dset(args, "Sex", RegisterState.SelectedSex);
    $dset(args, "NickName", RegisterState.Nickname);
    $dset(args, "Name", RegisterState.user);
    $dset(args, "Pass", RegisterState.pass);
    $dset(args, "site", this.site);
    var loader: RequestLoader = LoaderManager.Instance.creatLoader(RegisterState.RequestPath + "VisualizeRegister.ashx", BaseLoader.REQUEST_LOADER, args);
    loader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onCreatCharacterError"));
    loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onCreatCharacterComplete"));
    LoaderManager.Instance.startLoad(loader);
  }

  __onLoadLoginError(evt: LoaderEvent): void {
    var alert: BaseAlerFrame = AlertManager.Instance.simpleAlert("Aviso", "Sessão expirada, faça login novamente", "", "", true, false, false, LayerManager.ALPHA_BLOCKGOUND);
    alert.addEventListener(FrameEvent.RESPONSE, $m(this, "onResponse"));
  }

  __onLoadLoginComplete(evt: LoaderEvent): void {
    var alert: BaseAlerFrame = null;
    var xml: XML = new XML(evt.loader.content);
    if (xml.attribute("value").toString() == "false") {
      alert = AlertManager.Instance.simpleAlert("Aviso", String(xml.attribute("message")), "", "", true, false, false, LayerManager.ALPHA_BLOCKGOUND);
      alert.addEventListener(FrameEvent.RESPONSE, $m(this, "onResponse"));
    }
    else {
      this._creatLoginComplete = true;
      this.tryEnter();
    }
  }

  __onCreatCharacterError(evt: LoaderEvent): void {
    var alert: BaseAlerFrame = AlertManager.Instance.simpleAlert("Aviso", "Falha ao criar o personagem", "", "", true, false, false, LayerManager.ALPHA_BLOCKGOUND);
    alert.addEventListener(FrameEvent.RESPONSE, $m(this, "onResponse"));
  }

  __onCreatCharacterComplete(evt: LoaderEvent): void {
    var xml: XML = new XML(evt.loader.content);
    if (xml.attribute("value").toString() == "false") {
      this._registerView.chknameMsg = String(xml.attribute("message"));
    }
    else {
      this._creatCharacterComplete = true;
      this.tryEnter();
    }
  }

  onResponse(event: FrameEvent): void {
    event.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "onResponse"));
    ObjectUtils.disposeObject(event.currentTarget);
    navigateToURL(new URLRequest(RegisterState.LoginPath), "_self");
  }

  onResponse1(event: FrameEvent): void {
    event.currentTarget.removeEventListener(FrameEvent.RESPONSE, $m(this, "onResponse1"));
    ObjectUtils.disposeObject(event.currentTarget);
  }

  rsaEncry4(rsa: RSAKey, src: ByteArray): string {
    var dData: ByteArray = new ByteArray();
    rsa.encrypt(src, dData, src.length);
    return Base64.encodeByteArray(dData);
  }

  generateRsaKey(m: string, e: string): RSAKey {
    return this.generateRsaKey2(Base64.decodeToByteArray(m), Base64.decodeToByteArray(e));
  }

  generateRsaKey2(m: ByteArray, e: ByteArray): RSAKey {
    var mi: BigInteger = new BigInteger(m);
    var ei: BigInteger = new BigInteger(e);
    return new RSAKey(mi, ei.intValue());
  }

  creatWidthKey(mustNew: boolean): URLVariables {
    var data: URLVariables = new URLVariables();
    $dset(data, "selfid", "");
    $dset(data, "key", MD5.hash(RegisterState.pass));
    if (mustNew) {
      $dset(data, "rnd", Math.random());
    }
    return data;
  }

  loadServerList(): void {
    var loader: BaseLoader = LoaderManager.Instance.creatLoader(RegisterState.RequestPath + "ServerList.ashx", BaseLoader.REQUEST_LOADER);
    loader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadServerListComplete"));
    loader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onServerListLoadError"));
    LoaderManager.Instance.startLoad(loader);
  }

  removeEvent(): void {
    this._registerView.removeEventListener(RegisterEvent.ChageSex, $m(this, "__chageSex"));
    this._registerView.removeEventListener(RegisterEvent.CheckNickName, $m(this, "__checkNickname"));
    this._registerView.removeEventListener(RegisterEvent.EnterGame, $m(this, "__enterGame"));
    this._registerView.removeEventListener(RegisterEvent.NewEnterGame, $m(this, "__newenterGame"));
    this._registerView.removeEventListener(RegisterEvent.OldEnterGame, $m(this, "__oldenterGame"));
  }

  enterTrain(): void {
    var nickname: string = RegisterState.Nickname;
    var sex: string = RegisterState.SelectedSex ? "male" : "female";
    this.train.lunch(LayerManager.Instance.getLayerByType(LayerManager.GAME_BASE_LAYER), RegisterState.config, nickname, sex);
    getDefinitionByName("Loading").sendTo360Agent(RegisterState.config, RegisterState.user, 3);
  }

  tryEnter(): void {
    if (this._checkNicknameComplete && this._creatLoginComplete && this._creatCharacterComplete) {
      if (RegisterState.TrainerStandalone) {
        this.enterTrain();
        this.dispose();
      }
      else {
        this.addMainLoading();
        this.enterGame();
        this.dispose();
      }
    }
  }

}
$class(MainFigureView, "register.view.MainFigureView", {
  implements: [Disposeable],
  fields(this: MainFigureView) {
    this._progress = 0;
    this.train = new TrainLuncher();
    this._agentId = 4;
    this._charactorView ??= null;
    this._checkNicknameComplete ??= false;
    this._mainLoading ??= undefined;
    this._registerView ??= null;
    this._startupLoader ??= undefined;
    this._zoneName ??= null;
    this.SmallLoading ??= undefined;
    this.site = "";
    this.loader ??= null;
    this._creatLoginComplete = false;
    this._creatCharacterComplete = false;
  },
});
