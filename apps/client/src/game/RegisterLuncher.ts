// Gerado de `RegisterLuncher.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $cls, $each, $init, $m, XML, XMLList, int, trace } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { SmallLoading } from "./SmallLoading";
import { URLLoaderDataFormat } from "@ddt/flash/net/URLLoaderDataFormat";
import { Event } from "@ddt/flash/events/Event";
import { ProgressEvent } from "@ddt/flash/events/ProgressEvent";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { SecurityErrorEvent } from "@ddt/flash/events/SecurityErrorEvent";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { Loader } from "@ddt/flash/display/Loader";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { getDefinitionByName } from "@ddt/flash/utils/functions";
import type { MovieClip } from "@ddt/flash/display/MovieClip";

export class RegisterLuncher extends Sprite {
  declare _registerBg: Sprite;
  declare _config: XML;
  declare _user: string;
  declare _pass: string;
  declare _configURL: string;
  declare _rid: string;
  declare _baiduEnterCode: string;
  declare _hasRegistered: boolean;
  declare _nickname: string;
  declare _sex: boolean;
  declare progress: MovieClip;
  declare UIModuleLoader: any;
  declare StageReferance: any;
  declare LoaderManager: any;
  declare ClassUtils: any;
  declare ComponentSetting: any;
  declare LayerManager: any;
  declare LoaderSavingManager: any;
  declare _dataLoader: URLLoader;
  declare _oldFlashSite: string;
  declare _backUrl: string;
  declare _md5Dic: any;
  declare _isSecondLoad: boolean;

  static RegisterPath: string = "1.png";
  static readonly RegisterCodeModulePercent: number = 18;
  static readonly RegisterCodeModulePercent1: number = 34;
  static readonly RegisterUIModulePercent: number = 82;
  static readonly TrainerPercent: number = 53;
  static readonly EnterRegisterStateFunctionName: string = "register.RegisterState";
  static readonly RegisterUIModule: string = "choicefigure";
  static readonly ROAD_COMPONENT: string = "roadComponent";

  constructor() {
    super();
    $init(this);
  }

  lunch(config: XML, user: string, pass: string, rid: string, $baiduEnterCode: string, hasRegistered: boolean, nickname: string = "", sex: boolean = true, md5Dic: any = null): void {
    this._config = config;
    this._hasRegistered = hasRegistered;
    this._nickname = nickname;
    this._sex = sex;
    this._md5Dic = md5Dic;
    this._oldFlashSite = String(this._config.descendants("config")[0].child("FLASHSITE").attribute("value"));
    this._backUrl = String(this._config.descendants("config")[0].child("BACKUP_FLASHSITE").attribute("value"));
    RegisterLuncher.RegisterPath = this._oldFlashSite + RegisterLuncher.RegisterPath + "?" + Math.random();
    this._user = user;
    this._pass = pass;
    this._rid = rid;
    this._baiduEnterCode = $baiduEnterCode;
    this._registerBg = $as(new ($cls("asset.loading.RegisterBgAsset"))(), Sprite);
    this.addChild(this._registerBg);
    SmallLoading.Instance.show(false, true);
    SmallLoading.Instance.progress = 0;
    this._dataLoader = new URLLoader();
    this._dataLoader.dataFormat = URLLoaderDataFormat.BINARY;
    this._dataLoader.addEventListener(Event.COMPLETE, $m(this, "__registerDataComplete"));
    this._dataLoader.addEventListener(ProgressEvent.PROGRESS, $m(this, "__onRegisterProgress"));
    this._dataLoader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__loaderError"));
    this._dataLoader.addEventListener(SecurityErrorEvent.SECURITY_ERROR, $m(this, "__loaderError"));
    this._dataLoader.load(new URLRequest(RegisterLuncher.RegisterPath));
  }

  __loaderError(event: Event): void {
    trace(event);
  }

  dataLoaderRemoveEvent(): void {
    this._dataLoader.removeEventListener(Event.COMPLETE, $m(this, "__registerDataComplete"));
    this._dataLoader.removeEventListener(ProgressEvent.PROGRESS, $m(this, "__onRegisterProgress"));
    this._dataLoader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__loaderError"));
    this._dataLoader.removeEventListener(SecurityErrorEvent.SECURITY_ERROR, $m(this, "__loaderError"));
  }

  __registerDataComplete(event: Event): void {
    var bytes: ByteArray = (this._dataLoader.data as ByteArray);
    this.analyMd5(bytes);
  }

  analyMd5(content: ByteArray): void {
    var temp: ByteArray = null;
    this.regsisterLoad(content);
    return;
    if (Boolean(this._md5Dic) && (Boolean(this._md5Dic["1.png"]) || Boolean(this.hasHead(content)))) {
      if (this.compareMD5(content)) {
        temp = new ByteArray();
        content.position = 37;
        content.readBytes(temp);
        this.regsisterLoad(temp);
      }
      else {
        if (this._isSecondLoad) {
          if (ExternalInterface.available) {
            ExternalInterface.call("alert", RegisterLuncher.RegisterPath + ":is old");
          }
        }
        else {
          RegisterLuncher.RegisterPath = RegisterLuncher.RegisterPath.replace(this._oldFlashSite, this._backUrl);
          this._dataLoader.load(new URLRequest(RegisterLuncher.RegisterPath));
        }
        this._isSecondLoad = true;
      }
    }
    else {
      this.regsisterLoad(content);
    }
  }

  compareMD5(temp: ByteArray): boolean {
    var source: number = 0;
    var target: number = 0;
    var md5Bytes: ByteArray = new ByteArray();
    md5Bytes.writeUTFBytes(this._md5Dic["1.png"]);
    md5Bytes.position = 0;
    temp.position = 5;
    while (md5Bytes.bytesAvailable > 0) {
      source = md5Bytes.readByte();
      target = temp.readByte();
      if (source != target) {
        return false;
      }
    }
    return true;
  }

  hasHead(temp: ByteArray): boolean {
    var source: number = 0;
    var target: number = 0;
    var road7Byte: ByteArray = new ByteArray();
    road7Byte.writeUTFBytes(this.ComponentSetting.swf_head);
    road7Byte.position = 0;
    temp.position = 0;
    while (road7Byte.bytesAvailable > 0) {
      source = road7Byte.readByte();
      target = temp.readByte();
      if (source != target) {
        return false;
      }
    }
    return true;
  }

  regsisterLoad(content: ByteArray): void {
    this.dataLoaderRemoveEvent();
    var regsisterLoader: Loader = new Loader();
    regsisterLoader.contentLoaderInfo.addEventListener(Event.COMPLETE, $m(this, "__onLoadRegisterComplete"));
    regsisterLoader.loadBytes(content, new LoaderContext(false, ApplicationDomain.currentDomain));
  }

  __onRegisterProgress(event: ProgressEvent): void {
    SmallLoading.Instance.progress = int(event.bytesLoaded / event.bytesTotal * this.registerCodePercent);
  }

  __onLoadRegisterComplete(event: Event): void {
    var node: XML = null;
    this.initComponent();
    event.target.removeEventListener(Event.COMPLETE, $m(this, "__onLoadRegisterComplete"));
    event.target.removeEventListener(ProgressEvent.PROGRESS, $m(this, "__onRegisterProgress"));
    this.StageReferance.setup(this.stage);
    var loaderContext: LoaderContext = new LoaderContext(false, ApplicationDomain.currentDomain);
    this.LoaderManager.Instance.setup(loaderContext, String(Math.random()));
    var temp: XMLList = this._config.descendants("update");
    for (node of $each(temp)) {
      this.LoaderSavingManager.parseUpdate(node);
    }
    this.ClassUtils.uiSourceDomain = loaderContext.applicationDomain;
    this.ComponentSetting.LANGUAGE = this._config.descendants("config")[0].child("LANGUAGE").attribute("value");
    this.ComponentSetting.md5Dic = this._md5Dic;
    this.LayerManager.Instance.setup(this.StageReferance.stage);
    this.UIModuleLoader.Instance.setup(this._config.descendants("config")[0].child("FLASHSITE").attribute("value"), this._config.descendants("config")[0].child("BACKUP_FLASHSITE").attribute("value"));
    SmallLoading.Instance.setup(this.LayerManager.Instance.getLayerByType(this.LayerManager.STAGE_DYANMIC_LAYER));
    this.UIModuleLoader.Instance.addEventListener("uiMoudleProgress", $m(this, "__onUIModuleProgress"));
    this.UIModuleLoader.Instance.addEventListener("uiModuleComplete", $m(this, "__onUIModuleComplete"));
    this.UIModuleLoader.Instance.addUIModuleImp(RegisterLuncher.RegisterUIModule);
  }

  initComponent(): void {
    this.UIModuleLoader = getDefinitionByName("com.pickgliss.loader.UIModuleLoader");
    this.StageReferance = getDefinitionByName("com.pickgliss.toplevel.StageReferance");
    this.LoaderManager = getDefinitionByName("com.pickgliss.loader.LoaderManager");
    this.ClassUtils = getDefinitionByName("com.pickgliss.utils.ClassUtils");
    this.ComponentSetting = getDefinitionByName("com.pickgliss.ui.ComponentSetting");
    this.LayerManager = getDefinitionByName("com.pickgliss.ui.LayerManager");
    this.LoaderSavingManager = getDefinitionByName("com.pickgliss.loader.LoaderSavingManager");
  }

  __onUIModuleComplete(event: Event): void {
    this.UIModuleLoader.Instance.removeEventListener("uiMoudleProgress", $m(this, "__onUIModuleProgress"));
    this.UIModuleLoader.Instance.removeEventListener("uiModuleComplete", $m(this, "__onUIModuleComplete"));
    this.UIModuleLoader.Instance.addEventListener("uiModuleComplete", $m(this, "__onUIModuleComplete1"));
    this.UIModuleLoader.Instance.addUIModuleImp(RegisterLuncher.ROAD_COMPONENT);
  }

  __onUIModuleComplete1(event: Event): void {
    this.UIModuleLoader.Instance.removeEventListener("uiModuleComplete", $m(this, "__onUIModuleComplete1"));
    if (!this._hasRegistered) {
      SmallLoading.Instance.hide();
    }
    var RegisterState: any = getDefinitionByName(RegisterLuncher.EnterRegisterStateFunctionName);
    RegisterState.EnterRegisterState(this._config.descendants("config")[0], this._user, this._pass, this._rid, this._baiduEnterCode, this._hasRegistered, this._nickname, this._sex);
    getDefinitionByName("Loading").sendTo360Agent(this._config.descendants("config")[0], this._user, 2);
  }

  __onUIModuleProgress(event: Event): void {
    SmallLoading.Instance.progress = int(Math.round(event["loader"].progress * this.registerUIPercent) + this.registerCodePercent);
  }

  get registerCodePercent(): number {
    if (this._hasRegistered) {
      return 33;
    }
    return 49;
  }

  get registerUIPercent(): number {
    if (this._hasRegistered) {
      return 33;
    }
    return 51;
  }

}
$class(RegisterLuncher, "RegisterLuncher", {
  fields(this: RegisterLuncher) {
    this._registerBg ??= null;
    this._config ??= null;
    this._user ??= null;
    this._pass ??= null;
    this._configURL = "config.xml";
    this._rid ??= null;
    this._baiduEnterCode ??= null;
    this._hasRegistered ??= false;
    this._nickname ??= null;
    this._sex ??= false;
    this.progress ??= null;
    this.UIModuleLoader ??= undefined;
    this.StageReferance ??= undefined;
    this.LoaderManager ??= undefined;
    this.ClassUtils ??= undefined;
    this.ComponentSetting ??= undefined;
    this.LayerManager ??= undefined;
    this.LoaderSavingManager ??= undefined;
    this._dataLoader ??= null;
    this._oldFlashSite ??= null;
    this._backUrl ??= null;
    this._md5Dic = null;
    this._isSecondLoad = false;
  },
});
