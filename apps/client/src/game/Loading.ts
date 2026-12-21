// Gerado de `Loading.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $dset, $init, $m, $toXML, XML, XMLList, trace } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { URLLoader } from "@ddt/flash/net/URLLoader";
import { Event } from "@ddt/flash/events/Event";
import { URLRequest } from "@ddt/flash/net/URLRequest";
import { URLVariables } from "@ddt/flash/net/URLVariables";
import { StageAlign } from "@ddt/flash/display/StageAlign";
import { StageScaleMode } from "@ddt/flash/display/StageScaleMode";
import { SmallLoading } from "./SmallLoading";
import { ComponentSetting } from "./com/pickgliss/ui/ComponentSetting";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { Capabilities } from "@ddt/flash/system/Capabilities";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import { IOErrorEvent } from "@ddt/flash/events/IOErrorEvent";
import { ErrorEvent } from "@ddt/flash/events/ErrorEvent";
import { RegisterLuncher } from "./RegisterLuncher";
import { Loader } from "@ddt/flash/display/Loader";

export class Loading extends Sprite {
  declare _configLoader: URLLoader;
  declare _config: XML;
  declare _flashSite: string;
  declare _requestPath: string;
  declare _user: string;
  declare _pass: string;
  declare _configURL: string;
  declare _rid: string;
  declare _baiduEnterCode: string;
  declare _md5Loader: URLLoader;
  declare _md5URL: string;
  declare _md5Dic: any;

  static readonly LOADER_TOTAL_NUM: number = 13;
  static readonly BG: any[] = ["images/bg/1.jpg", "images/bg/2.jpg", "images/bg/3.jpg"];

  constructor() {
    super();
    $init(this);
    this._configURL = "config.xml";
    this._md5URL = "md5.xml";
    if (Boolean(this.stage)) {
      this.init();
    }
    else {
      this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "init"));
    }
  }

  // Called by name by the legacy launchers. Never forward account data.
  static sendTo360Agent(_config: XML, _user: string, _type: number): void {}

  init(event: Event = null): void {
    this.stage.align = StageAlign.TOP_LEFT;
    this.stage.scaleMode = StageScaleMode.EXACT_FIT;
    SmallLoading.Instance.setup(this);
    if (Boolean(this.stage.loaderInfo.parameters["user"])) {
      this._user = this.stage.loaderInfo.parameters["user"];
    }
    if (Boolean(this.stage.loaderInfo.parameters["key"])) {
      this._pass = this.stage.loaderInfo.parameters["key"];
    }
    if (Boolean(this.stage.loaderInfo.parameters["rid"])) {
      this._rid = this.stage.loaderInfo.parameters["rid"];
    }
    this._baiduEnterCode = this.stage.loaderInfo.parameters["enterCode"];
    if (Boolean(this.stage.loaderInfo.parameters["isGuest"])) {
      ComponentSetting.ISGUEST = this.stage.loaderInfo.parameters["isGuest"] == "false" ? false : true;
    }
    if (Boolean(this.stage.loaderInfo.parameters["config"]) && String(this.stage.loaderInfo.parameters["config"]).length > 1) {
      this._configURL = this.stage.loaderInfo.parameters["config"];
    }
    this.tellVersion();
    this.loadConfig();
  }

  tellVersion(): void {
    if (ExternalInterface.available) {
      ExternalInterface.call("isSafeFlash", String(Capabilities.version.split(" ")[1]));
    }
  }

  loadConfig(): void {
    var loaderContext: LoaderContext = new LoaderContext(false, ApplicationDomain.currentDomain);
    this._configLoader = new URLLoader();
    this._configLoader.addEventListener(Event.COMPLETE, $m(this, "__onConfigLoadComplete"));
    this._configLoader.load(new URLRequest(this._configURL + "?rnd=" + Math.random().toString()));
  }

  __onConfigLoadComplete(event: Event): void {
    this._configLoader.removeEventListener(Event.COMPLETE, $m(this, "__onConfigLoadComplete"));
    this._config = new XML(event.target.data);
    this._requestPath = String(this._config.descendants("config")[0].child("REQUEST_PATH").attribute("value"));
    ComponentSetting.FLASHSITE = String(this._config.descendants("config")[0].child("FLASHSITE").attribute("value"));
    ComponentSetting.BACKUP_FLASHSITE = String(this._config.descendants("config")[0].child("BACKUP_FLASHSITE").attribute("value"));
    ComponentSetting.USEMD5 = this._config.descendants("config")[0].child("USE_MD5").attribute("value").toString() == "true" ? true : false;
    if (Boolean(this.stage.loaderInfo.parameters["user"])) {
      this._user = this.stage.loaderInfo.parameters["user"];
    }
    if (ComponentSetting.USEMD5) {
      this._md5Loader = new URLLoader();
      this._md5Loader.addEventListener(Event.COMPLETE, $m(this, "__onMd5LoadComplete"));
      this._md5Loader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__md5IoErrorHandler"));
      this._md5Loader.load(new URLRequest(this._md5URL + "?rnd=" + Math.random().toString()));
    }
    else {
      this.loadSelectList();
    }
  }

  __md5IoErrorHandler(event: IOErrorEvent): void {
    this._md5Loader.removeEventListener(Event.COMPLETE, $m(this, "__onMd5LoadComplete"));
    this._md5Loader.removeEventListener(IOErrorEvent.IO_ERROR, $m(this, "__md5IoErrorHandler"));
    if (ExternalInterface.available) {
      ExternalInterface.call("alert", "load md5.xml have problem");
    }
  }

  __onMd5LoadComplete(event: Event): void {
    var md5name: string = null;
    var md5: string = null;
    this._md5Loader.removeEventListener(Event.COMPLETE, $m(this, "__onMd5LoadComplete"));
    this._md5Dic = new Object();
    var xml: XML = $toXML(event.target.data);
    var xmlList: XMLList = xml.descendants("Item");
    for (var i: number = 0; i < xmlList.length(); i++) {
      md5name = String(xmlList[i].attribute("name"));
      md5name = md5name.toLowerCase();
      md5 = String(xmlList[i].attribute("md5"));
      $dset(this._md5Dic, md5name, md5);
    }
    ComponentSetting.md5Dic = this._md5Dic;
    this.loadSelectList();
  }

  loadSelectList(): void {
    var variable: URLVariables = new URLVariables();
    $dset(variable, "username", this._user);
    $dset(variable, "rnd", Math.random());
    var request: URLRequest = new URLRequest(this._requestPath + "LoginSelectList.ashx");
    request.data = variable;
    var loader: URLLoader = new URLLoader();
    loader.addEventListener(Event.COMPLETE, $m(this, "__onloadSelectListComplete"));
    loader.addEventListener(IOErrorEvent.IO_ERROR, $m(this, "__onloadSelectListError"));
    loader.load(request);
  }

  __onloadSelectListError(event: IOErrorEvent): void {
    throw new ErrorEvent("SELECTLIST_LOAD_ERROR", true, false, "Load selectList fail! please try again later!");
  }

  __onloadSelectListComplete(event: Event): void {
    var registerLoading: RegisterLuncher = null;
    var registerLoading1: RegisterLuncher = null;
    var nickname: string = null;
    var sex: boolean = false;
    var loader: Loader = null;
    var xmllist: XMLList = $toXML(event.target.data).descendants("Item");
    if (xmllist.length() < 1) {
      registerLoading = new RegisterLuncher();
      this.addChild(registerLoading);
      registerLoading.lunch(this._config, this._user, this._pass, this._rid, this._baiduEnterCode, false, "", true, this._md5Dic);
    }
    else if (xmllist.length() == 1 && xmllist[0].attribute("IsFirst") <= 1) {
      registerLoading1 = new RegisterLuncher();
      this.addChild(registerLoading1);
      nickname = String(xmllist[0].attribute("NickName"));
      sex = xmllist[0].attribute("Sex").toString() == "true";
      registerLoading1.lunch(this._config, this._user, this._pass, this._rid, this._baiduEnterCode, true, nickname, sex, this._md5Dic);
    }
    else {
      loader = new Loader();
      trace(this.stage.loaderInfo.loaderURL.replace("Loading.swf", "DDT_Loading.swf"));
      loader.load(new URLRequest(this.stage.loaderInfo.loaderURL.replace("Loading.swf", "DDT_Loading.swf") + "?rnd=" + Math.random()), new LoaderContext(false, ApplicationDomain.currentDomain));
      this.addChild(loader);
    }
    Loading.sendTo360Agent(this._config.descendants("config")[0], this._user, 1);
  }

  __loginComplte(event: Event): void {
    event.currentTarget.removeEventListener(Event.COMPLETE, $m(this, "__loginComplte"));
    this.loadConfig();
  }

}
$class(Loading, "Loading", {
  fields(this: Loading) {
    this._configLoader ??= null;
    this._config ??= null;
    this._flashSite ??= null;
    this._requestPath ??= null;
    this._user = "";
    this._pass = "";
    this._configURL = "config.xml";
    this._rid = "";
    this._baiduEnterCode = "";
    this._md5Loader ??= null;
    this._md5URL = "";
    this._md5Dic ??= null;
  },
});
