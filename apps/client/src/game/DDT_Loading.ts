// Gerado de `DDT_Loading.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $class, $each, $init, $m, XML, XMLList } from "@ddt/flash/as3";
import { Sprite } from "@ddt/flash/display/Sprite";
import { NormalLuncher } from "./NormalLuncher";
import { Event } from "@ddt/flash/events/Event";
import { StageAlign } from "@ddt/flash/display/StageAlign";
import { StageScaleMode } from "@ddt/flash/display/StageScaleMode";
import { StageReferance } from "./com/pickgliss/toplevel/StageReferance";
import { LoaderContext } from "@ddt/flash/system/LoaderContext";
import { ApplicationDomain } from "@ddt/flash/system/ApplicationDomain";
import { LoaderManager } from "./com/pickgliss/loader/LoaderManager";
import { ClassUtils } from "./com/pickgliss/utils/ClassUtils";
import { BaseLoader } from "./com/pickgliss/loader/BaseLoader";
import { LoaderEvent } from "./com/pickgliss/loader/LoaderEvent";
import { LoaderSavingManager } from "./com/pickgliss/loader/LoaderSavingManager";
import { ComponentSetting } from "./com/pickgliss/ui/ComponentSetting";
import { LayerManager } from "./com/pickgliss/ui/LayerManager";
import { UIModuleLoader } from "./com/pickgliss/loader/UIModuleLoader";
import { ErrorEvent } from "@ddt/flash/events/ErrorEvent";
import type { TextLoader } from "./com/pickgliss/loader/TextLoader";

export class DDT_Loading extends Sprite {
  declare _configLoader: TextLoader;
  declare _config: XML;
  declare _luncher: NormalLuncher;
  declare _requestPath: string;
  declare _user: string;
  declare _pass: string;
  declare _configURL: string;
  declare _minGrade: number;
  declare _rid: string;
  declare _baiduEnterCode: string;

  static time: number = NaN;

  constructor() {
    super();
    $init(this);
    this._configURL = "config.xml";
    if (Boolean(this.stage)) {
      this.init();
    }
    else {
      this.addEventListener(Event.ADDED_TO_STAGE, $m(this, "init"));
    }
  }

  init(event: Event = null): void {
    this.removeEventListener(Event.ADDED_TO_STAGE, $m(this, "init"));
    DDT_Loading.time = new Date().getTime();
    this.stage.align = StageAlign.TOP_LEFT;
    this.stage.scaleMode = StageScaleMode.EXACT_FIT;
    StageReferance.setup(this.stage);
    if (Boolean(this.stage.loaderInfo.parameters["config"]) && String(this.stage.loaderInfo.parameters["config"]).length > 1) {
      this._configURL = this.stage.loaderInfo.parameters["config"];
    }
    var loaderContext: LoaderContext = new LoaderContext(false, ApplicationDomain.currentDomain);
    LoaderManager.Instance.setup(loaderContext, String(Math.random()));
    ClassUtils.uiSourceDomain = loaderContext.applicationDomain;
    this._configLoader = LoaderManager.Instance.creatLoader(this._configURL, BaseLoader.TEXT_LOADER);
    this._configLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onConfigLoadComplete"));
    LoaderManager.Instance.startLoad(this._configLoader);
  }

  __onConfigLoadComplete(event: LoaderEvent): void {
    var node: XML = null;
    this._configLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onConfigLoadComplete"));
    var config: XML = new XML(event.loader.content);
    var temp: XMLList = config.descendants("update");
    for (node of $each(temp)) {
      LoaderSavingManager.parseUpdate(node);
    }
    temp = config.descendants("config");
    if (temp.length() > 0) {
      this._config = temp[0];
      ComponentSetting.LANGUAGE = String(this._config[0].child("LANGUAGE").attribute("value"));
      this._requestPath = String(this._config[0].child("REQUEST_PATH").attribute("value"));
      LayerManager.Instance.setup(StageReferance.stage);
      UIModuleLoader.Instance.setup(String(this._config[0].child("FLASHSITE").attribute("value")), String(this._config[0].child("BACKUP_FLASHSITE").attribute("value")));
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
      this.lunchNormal();
      return;
    }
    throw new ErrorEvent("SELECTLIST_LOAD_ERROR", true, false, "Load config file fail! please try again later!");
  }

  lunchNormal(): void {
    this._luncher = new NormalLuncher();
    this._luncher.lunch(this._config, this._user, this._pass, this._rid, this._baiduEnterCode);
  }

}
$class(DDT_Loading, "DDT_Loading", {
  fields(this: DDT_Loading) {
    this._configLoader ??= null;
    this._config ??= null;
    this._luncher ??= null;
    this._requestPath ??= null;
    this._user = "";
    this._pass = "";
    this._configURL = "config.xml";
    this._minGrade ??= 0;
    this._rid = "";
    this._baiduEnterCode = "";
  },
});
