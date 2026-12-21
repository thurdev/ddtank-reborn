// Gerado de `com/pickgliss/loader/UIModuleLoader.as` (vendor/DDTank41/Source Flash/src) por tools/as3-to-ts.
// Código-fonte do jogo em TS: pode editar à vontade depois do congelamento (ver docs/client-pixi/TRANSPILADOR.md).
/* eslint-disable */
import { $as, $class, $init, $m, XML } from "@ddt/flash/as3";
import { EventDispatcher } from "@ddt/flash/events/EventDispatcher";
import { BaseLoader } from "./BaseLoader";
import { ComponentSetting } from "../ui/ComponentSetting";
import { LoaderManager } from "./LoaderManager";
import { LoaderEvent } from "./LoaderEvent";
import { ByteArray } from "@ddt/flash/utils/ByteArray";
import { ExternalInterface } from "@ddt/flash/external/ExternalInterface";
import { FZip } from "../../../deng/fzip/FZip";
import { Event } from "@ddt/flash/events/Event";
import { ComponentFactory } from "../ui/ComponentFactory";
import { UIModuleEvent } from "../events/UIModuleEvent";
import type { FZipFile } from "../../../deng/fzip/FZipFile";

export class UIModuleLoader extends EventDispatcher {
  declare _uiModuleLoadMode: string;
  declare _loadingLoaders: BaseLoader[];
  declare _queue: string[];
  declare _backupUrl: string;
  declare _zipPath: string;
  declare _zipLoadComplete: boolean;
  declare _zipLoader: BaseLoader;
  declare _isSecondLoad: boolean;

  static readonly XMLPNG: string = "xml.png";
  static readonly CONFIG_ZIP: string = "configZip";
  static readonly CONFIG_XML: string = "configXml";
  static _baseUrl: string = "";
  static _instance: UIModuleLoader = null;

  constructor() {
    super();
    $init(this);
    this._queue = [];
    this._loadingLoaders = [];
  }

  static get Instance(): UIModuleLoader {
    if (UIModuleLoader._instance == null) {
      UIModuleLoader._instance = new UIModuleLoader();
    }
    return UIModuleLoader._instance;
  }

  addUIModlue(module: string): void {
    if (this._queue.indexOf(module) != -1) {
      return;
    }
    this._queue.push(module);
    if (!this.isLoading && this._zipLoadComplete) {
      this.loadNextModule();
    }
  }

  addUIModuleImp(module: string, state: string = null): void {
    var index: number = this._queue.indexOf(module);
    if (index != -1) {
      this._queue.splice(index, 1);
    }
    if (this._zipLoadComplete) {
      this.loadModuleConfig(module, state);
    }
    else {
      this._queue.unshift(module);
    }
  }

  setup(baseUrl: string = "", backupUrl: string = ""): void {
    UIModuleLoader._baseUrl = baseUrl;
    this._backupUrl = backupUrl;
    ComponentSetting.FLASHSITE = UIModuleLoader._baseUrl;
    ComponentSetting.BACKUP_FLASHSITE = this._backupUrl;
    this._zipPath = UIModuleLoader._baseUrl + ComponentSetting.getUIConfigZIPPath();
    this._uiModuleLoadMode = UIModuleLoader.CONFIG_ZIP;
    this._zipLoadComplete = false;
    this.loadZipConfig();
  }

  get baseUrl(): string {
    return UIModuleLoader._baseUrl;
  }

  loadZipConfig(): void {
    if (this._uiModuleLoadMode == UIModuleLoader.CONFIG_XML) {
      return;
    }
    this._zipLoader = LoaderManager.Instance.creatLoader(this._zipPath, BaseLoader.BYTE_LOADER);
    this._zipLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadZipComplete"));
    LoaderManager.Instance.startLoad(this._zipLoader);
  }

  __onLoadZipComplete(event: LoaderEvent): void {
    var temp: ByteArray = this._zipLoader.content;
    this.analyMd5(temp);
  }

  analyMd5(content: ByteArray): void {
    var temp: ByteArray = null;
    this.zipLoad(content);
    return;
    if (ComponentSetting.md5Dic[UIModuleLoader.XMLPNG] || this.hasHead(content)) {
      if (this.compareMD5(content)) {
        temp = new ByteArray();
        content.position = 37;
        content.readBytes(temp);
        this.zipLoad(temp);
      }
      else {
        if (this._isSecondLoad) {
          if (ExternalInterface.available) {
            ExternalInterface.call("alert", this._zipPath + ":is old");
          }
        }
        else {
          this._zipPath = this._zipPath.replace(ComponentSetting.FLASHSITE, ComponentSetting.BACKUP_FLASHSITE);
          this._zipLoader.url = this._zipPath + "?rnd=" + Math.random();
          this._zipLoader.isLoading = false;
          this._zipLoader.loadFromWeb();
        }
        this._isSecondLoad = true;
      }
    }
    else {
      this.zipLoad(content);
    }
  }

  compareMD5(temp: ByteArray): boolean {
    var source: number = 0;
    var target: number = 0;
    var md5Bytes: ByteArray = new ByteArray();
    md5Bytes.writeUTFBytes(ComponentSetting.md5Dic[UIModuleLoader.XMLPNG]);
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
    road7Byte.writeUTFBytes(ComponentSetting.swf_head);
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

  zipLoad(content: ByteArray): void {
    var zip: FZip = new FZip();
    zip.addEventListener(Event.COMPLETE, $m(this, "__onZipParaComplete"));
    zip.loadBytes(content);
  }

  __onZipParaComplete(event: Event): void {
    var file: FZipFile = null;
    var xml: XML = null;
    this._zipLoader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onLoadZipComplete"));
    var zip: FZip = $as(event.currentTarget, FZip);
    zip.removeEventListener(Event.COMPLETE, $m(this, "__onZipParaComplete"));
    var count: number = zip.getFileCount();
    for (var i: number = 0; i < count; i++) {
      file = zip.getFileAt(i);
      xml = new XML(file.content.toString());
      ComponentFactory.Instance.setup(xml);
    }
    this._zipLoadComplete = true;
    this.loadNextModule();
  }

  get isLoading(): boolean {
    return this._loadingLoaders.length > 0;
  }

  __onConfigLoadComplete(event: LoaderEvent): void {
    var config: XML = null;
    var resourcePath: string = null;
    event.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onConfigLoadComplete"));
    event.loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    this._loadingLoaders.splice(this._loadingLoaders.indexOf(event.loader), 1);
    if (event.loader.isSuccess) {
      config = new XML(event.loader.content);
      resourcePath = String(config.attribute("source"));
      ComponentFactory.Instance.setup(config);
      this.loadModuleUI(resourcePath, event.loader.loadProgressMessage, event.loader.loadCompleteMessage);
    }
    else {
      this.removeLastLoader(event.loader);
      this.dispatchEvent(new UIModuleEvent(UIModuleEvent.UI_MODULE_COMPLETE, event.loader));
      this.loadNextModule();
    }
  }

  __onLoadError(event: LoaderEvent): void {
    this.dispatchEvent(new UIModuleEvent(UIModuleEvent.UI_MODULE_ERROR, event.loader));
  }

  __onResourceComplete(event: LoaderEvent): void {
    event.loader.removeEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    event.loader.removeEventListener(LoaderEvent.PROGRESS, $m(this, "__onResourceProgress"));
    event.loader.removeEventListener(LoaderEvent.COMPLETE, $m(this, "__onResourceComplete"));
    this.removeLastLoader(event.loader);
    this.dispatchEvent(new UIModuleEvent(UIModuleEvent.UI_MODULE_COMPLETE, event.loader));
    this.loadNextModule();
  }

  removeLastLoader(loader: BaseLoader): void {
    this._loadingLoaders.splice(this._loadingLoaders.indexOf(loader), 1);
    this._queue.splice(this._queue.indexOf(loader.loadProgressMessage), 1);
  }

  __onResourceProgress(event: LoaderEvent): void {
    this.dispatchEvent(new UIModuleEvent(UIModuleEvent.UI_MODULE_PROGRESS, event.loader));
  }

  loadNextModule(): void {
    if (this._queue.length <= 0) {
      return;
    }
    var loadingModule: string = this._queue[0];
    if (!this.isLoadingModule(loadingModule)) {
      this.loadModuleConfig(loadingModule);
    }
  }

  isLoadingModule(module: string): boolean {
    for (var i: number = 0; i < this._loadingLoaders.length; i++) {
      if (this._loadingLoaders[i].loadProgressMessage == module) {
        return true;
      }
    }
    return false;
  }

  loadModuleConfig(module: string, state: string = ""): void {
    var textLoader: BaseLoader = null;
    if (this._uiModuleLoadMode == UIModuleLoader.CONFIG_XML) {
      textLoader = LoaderManager.Instance.creatLoader(UIModuleLoader._baseUrl + ComponentSetting.getUIConfigXMLPath(module), BaseLoader.TEXT_LOADER);
      textLoader.loadProgressMessage = module;
      textLoader.loadCompleteMessage = state;
      textLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onConfigLoadComplete"));
      textLoader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
      textLoader.loadErrorMessage = "加载UI配置文件" + textLoader.url + "出现错误";
      this._loadingLoaders.push(textLoader);
      LoaderManager.Instance.startLoad(textLoader, true);
    }
    else {
      this.loadModuleUI(UIModuleLoader._baseUrl + ComponentSetting.getUISourcePath(module), module, state);
    }
  }

  loadModuleUI(uipath: string, module: string = "", state: string = ""): void {
    var uiResourceLoader: BaseLoader = LoaderManager.Instance.creatLoader(uipath, BaseLoader.MODULE_LOADER);
    uiResourceLoader.loadProgressMessage = module;
    uiResourceLoader.loadCompleteMessage = state;
    uiResourceLoader.loadErrorMessage = "加载ui资源：" + uiResourceLoader.url + "出现错误";
    uiResourceLoader.addEventListener(LoaderEvent.LOAD_ERROR, $m(this, "__onLoadError"));
    uiResourceLoader.addEventListener(LoaderEvent.PROGRESS, $m(this, "__onResourceProgress"));
    uiResourceLoader.addEventListener(LoaderEvent.COMPLETE, $m(this, "__onResourceComplete"));
    this._loadingLoaders.push(uiResourceLoader);
    LoaderManager.Instance.startLoad(uiResourceLoader, true);
  }

}
$class(UIModuleLoader, "com.pickgliss.loader.UIModuleLoader", {
  fields(this: UIModuleLoader) {
    this._uiModuleLoadMode = "configXml";
    this._loadingLoaders ??= null;
    this._queue ??= null;
    this._backupUrl = "";
    this._zipPath = "";
    this._zipLoadComplete = true;
    this._zipLoader ??= null;
    this._isSecondLoad = false;
  },
  describe: "a:baseUrl:String:readonly;a:isLoading:Boolean:readonly",
});
